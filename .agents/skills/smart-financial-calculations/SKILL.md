---
name: smart-financial-calculations
description: Produce auditable calculations for advertising packages, commissions, discounts, budgets, and platform revenue without inventing prices or exchange rates.
---

# SMART LEBANON Financial Calculations

Use whenever calculating commercial prices, discounts, commission, campaign budgets, revenue, or currency conversions.

## Calculation rules
- Use only owner-approved price lists, documented transaction data, or values explicitly supplied for the calculation.
- State currency, units, time period, tax treatment, rounding rule, and all assumptions.
- Keep original amounts and calculated outputs separate; retain full precision internally and round only for display.
- For a discount: final price = original price × (1 − discount rate). Show the amount saved and final price.
- For commission: commission = eligible base × approved commission rate. Define whether taxes, refunds, and discounts are included in the base.
- For revenue reporting, distinguish gross bookings, invoiced amounts, collected cash, refunds, fees, and net revenue.
- Never mix LBP and foreign currencies without a dated, sourced exchange rate and explicit conversion direction.
- Do not infer taxes, legal obligations, payment fees, or current market prices.

## Reconciliation
Recalculate totals independently, compare line items with subtotals, detect negative or implausible values, and explain rounding differences. Flag missing invoices, rates, dates, or approval records.

## Approval and safety
Calculations are not authorization. Owner approval is required before sending a binding quote, publishing a price/discount, committing a budget, or initiating a payment. Never request or store card numbers, passwords, banking credentials, or one-time codes.

## Output
Show formula, inputs, units, source, result, rounding, assumptions, and approval status. Label estimates and scenarios clearly. Do not present projections as actual results or guarantee revenue.
