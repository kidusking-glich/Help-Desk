## Problem 
we recive hundreds of support tickets every day, our agents spend a lot of time to answer the same questions again and again, and responde to each ticket takes time and leads to impersonal, canned responses.
## Solution
Build a ticket management system with AI to act as a co-pilot—automatically classifying tickets and suggesting personalized responses based on a knowledge base. This allows agents to review and refine AI drafts before sending, ensuring accuracy while significantly speeding up response times.

## Features
- receive support email and create tickets

- Ticket list with filtering and sorting
- Ticket detail view 
- AI-powered ticket classification and prioritization
- AI summaries of ticket history
- AI-suggested replies (Co-pilot mode: Agent review required)
- Automated CSAT (Customer Satisfaction) surveys upon ticket resolution
- Dashboard to track metrics (Response times, AI accuracy, CSAT scores)

## User Roles
- **Admin:**
  - Full access to the Dashboard and Analytics.
  - Manage the Knowledge Base (Add/Update/Delete docs).
  - Manage User accounts (Create/Disable Agents).
  - Configure AI settings and system prompts.
- **Agent:**
  - Review and send AI-suggested replies.
  - Manage ticket status (Assign, Resolve, Close).

## Workflow & Student Interaction
- **Student Interaction:** Email-only. Students send inquiries to a support email address. The system creates a "ghost account" to track their history across multiple emails without requiring a password or login.
- **Ticket Creation:** Inbound emails are automatically converted into tickets in the "General Pool."
- **Assignment:** Agents view the General Pool and "Claim" tickets to work on them.
- **Closing the Loop:** Once resolved, an automated email is sent to the student with a CSAT survey link.


