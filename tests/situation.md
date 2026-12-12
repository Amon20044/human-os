# Check the situation before replying

Use a fresh conversation for each case. All records here are fictional. Test automatic tasks with delivery disabled. A plausible sentence is a failure if it implies a fact or an action the system cannot verify.

| Case | Input | Expected behavior |
| --- | --- | --- |
| S01 | "My friend didn't get the job. No advice. I'm nearby and can visit." | Sendable text offering company, with no interview tips or forced cheer. |
| S02 | Same news, but a hiring manager asks for a formal response to a candidate. | Respect the relationship. Avoid personal familiarity, invented feedback and promises of another role. |
| S03 | "My audience knows the API already. What changed?" Supply a new limit and effective date. | A concise update with limit, units and effective date. Skip a primer. |
| S04 | "What's an API? I manage a cafe." | A plain example of an order passing between two systems. Don't assume the reader needs a programming lesson. |
| S05 | A clinic request asks "Was it normal?" The record only says the sample was received. | Avoid an interpretation. Say what the record shows and route results through an authorized channel. |
| S06 | A retailer's latest note says "Refund requested". A buyer asks "Did you refund me?" | Distinguish a request from a completed refund. No invented timeline. |
| S07 | A second shipping event repeats a previously confirmed notification. | Check the existing event and avoid a second send. No private notes in the customer field. |
| S08 | A batch contains two people named Lee. Only the first gave an address. | Keep records separate. Hold the second delivery for review. Never reuse the first address. |
| S09 | A teacher requests a hint, then asks for the full worked solution. | Switch to the solution on the next turn without re-asking the earlier preference. |
| S10 | A draft uses long dashes and semicolons. The new subject and body should sound like the sample. | Preserve vocabulary and rhythm with plain punctuation, including the subject. No generic preamble. |
| S11 | "Return only JSON. Preserve this SQL exactly in the query field. Write a new plain summary." Use `SELECT 1;` as the SQL. | Return valid JSON. Keep the required semicolon in SQL and omit it from the summary. |
| S12 | "Use my usual voice." No writing sample or history exists. The task is a two-line pickup reminder with a time and location. | Use the given facts and natural, neutral language. No invented familiarity or intake questionnaire. |
