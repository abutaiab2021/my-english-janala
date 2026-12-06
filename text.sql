/* Formatted on 12/6/2026 1:37:26 PM (QP5 v5.277) */
  SELECT CLAIM_NO,
         CLAIM_STATUS,
         SL_ORDER1,
         SL_ORDER2,
         CLAIM_TYPE,
         PARENT_DESC,
         INTEREST_COVERED,
         CUST_ID,
         NAME,
         GROUP_ID,
         CLINT_PAID,
         SURVEY_PAID,
         T_PAID,
         SUM (T_ASS) T_ASS,
         SUM (ASSES_AMOUNT) ASSES_AMOUNT,
         SUM (SURVEY_FEE) SURVEY_FEE
    FROM (  SELECT A.CLAIM_NO,
                   TO_NUMBER (SUBSTR (A.CLAIM_NO, -4, 4)) SL_ORDER1,
                   TO_NUMBER (SUBSTR (A.CLAIM_NO, -13, 5)) SL_ORDER2,
                   DECODE (A.CLAIM_STATUS,
                           'I', 'Intimated only',
                           'S', 'Partial Paid',
                           'P', 'Full Paid',
                           'N', 'Claim Not Settled and Closed',
                           'Y', 'Previous Year',
                           'B', 'NO Claim',
                           'A', 'No Claim Survey fees Pending',
                           'R', 'Risk is not Cover by the policy',
                           'F', 'No Claim only Survey Fee paid',
                           'L', 'No Claim Letter Issued',
                           NULL)
                      CLAIM_STATUS,
                   A.CLAIM_TYPE,
                   D.PARENT_DESC,
                   A.INTEREST_COVERED,
                   A.CUST_ID,
                   E.NAME,
                   E.GROUP_ID,
                   NVL (B.ASSES_AMOUNT, 0) ASSES_AMOUNT,
                   (  NVL (B.SURV_FEE_AMOUNT, 0)
                    + NVL (B.SURV_VAT_AMT, 0)
                    + NVL (B.OTHER_EXP, 0))
                      SURVEY_FEE,
                   (  NVL (B.ASSES_AMOUNT, 0)
                    + NVL (B.SURV_FEE_AMOUNT, 0)
                    + NVL (B.SURV_VAT_AMT, 0)
                    + NVL (B.OTHER_EXP, 0))
                      T_ASS,
                   SUM (
                      CASE WHEN C.TO_WHOM = 'C' THEN C.CHEQUE_AMOUNT ELSE 0 END)
                      CLINT_PAID,
                   SUM (
                      CASE WHEN C.TO_WHOM = 'S' THEN C.CHEQUE_AMOUNT ELSE 0 END)
                      SURVEY_PAID,
                   SUM (C.CHEQUE_AMOUNT) T_PAID
              FROM CLAIM_REGISTER A,
                   CLAIM_ASSESMENT B,
                   CLAIM_PAID_REGISTER C,
                   INSURANCE_TYPE D,
                   CUSTOMER E
             WHERE     A.INTIMATION_DATE BETWEEN to_date(:D1,'DD/MM/RRRR') AND to_date(:D2,'DD/MM/RRRR')
                   AND A.CLAIM_NO = B.CLAIM_NO
                   AND A.CLAIM_NO = C.CLAIM_NO(+)
                   AND A.CLAIM_TYPE = D.INS_TYPE
                   AND A.CUST_ID = E.CUST_ID
                   -- OPTIONAL CLIENT FILTER
                   AND ( upper(:P_CUST_ID) IS NULL OR upper(A.CUST_ID) = upper(:P_CUST_ID))
                   -- OPTIONAL GROUP FILTER
                   AND ( upper(:P_GROUP_ID) IS NULL OR upper(E.GROUP_ID) = upper(:P_GROUP_ID))
          GROUP BY A.CLAIM_NO,
                   A.CLAIM_TYPE,
                   A.INTEREST_COVERED,
                   D.PARENT_DESC,
                   A.CUST_ID,
                   E.NAME,
                   E.GROUP_ID,
                   B.ASSES_AMOUNT,
                   B.SURV_FEE_AMOUNT,
                   B.SURV_VAT_AMT,
                   B.OTHER_EXP,
                   A.CLAIM_STATUS
          ORDER BY 2, 3)
GROUP BY CLAIM_NO,
         CLAIM_STATUS,
         SL_ORDER1,
         SL_ORDER2,
         CLAIM_TYPE,
         PARENT_DESC,
         INTEREST_COVERED,
         CUST_ID,
         NAME,
         GROUP_ID,
         CLINT_PAID,
         SURVEY_PAID,
         T_PAID
ORDER BY SL_ORDER1 ASC, SL_ORDER2 ASC;