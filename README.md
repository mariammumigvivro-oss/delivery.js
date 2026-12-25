
# HW05 - Delivery Calculator

This program calculates delivery fees and the final order price.

## Pricing rules
- Free delivery for members.
- Free delivery for orders of 50 GEL or more.
- Otherwise: 3 GEL + 0.5 GEL per kilometre.

## Test cases

1. Member: Order 30 GEL, distance 5 km.
   Expected delivery: 0 GEL.

2. Large order: Order 60 GEL, distance 4 km.
   Expected delivery: 0 GEL.

3. Small, far order: Order 20 GEL, distance 10 km.
   Expected delivery: 8 GEL.

## Error encountered

**Error:** SyntaxError

**What happened:** I initially wrote `=<` instead of `<=` when comparing numbers in an if statement.

**How I fixed it:** I changed `=<` to `<=` and ran the program again.

