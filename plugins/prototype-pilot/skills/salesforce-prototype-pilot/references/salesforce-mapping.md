# Salesforce mapping

The data panel turns a pretty app into an architecture story: for each screen, the records, the object or API they come from, and the query. It must be honest - a wrong object name in front of a Salesforce-savvy customer costs more than the panel gains.

## Rules

- **Only clouds the customer licenses.** Industry clouds (Automotive, Manufacturing, Health, Financial Services, Consumer Goods), Field Service, Scheduler, Loyalty Management and Revenue Cloud are separate licences. Ask in the brief which ones the customer has; without an answer, build on the core - Sales and Service Cloud, Experience Cloud, Knowledge, Messaging - with custom objects where a real project would add them. An industry object in the panel that the customer does not own is a wrong promise, and it travels into the README, the captions of a demo video and the talk track. Say what the solution uses and leave out what it does not - "without an industry cloud" on a slide or a caption only points at a gap.
- **Standard objects where they exist, custom where a real project would add one.** `Journey_Milestone__c` is fine; inventing a standard object is not.
- **Check names you are unsure of** in the object reference or the org (see [sources.md](sources.md)). Industry clouds rename and add objects between releases.
- **Fields in API shape** - `PersonEmail`, `Status`, `AccountId`, custom fields with `__c` - so the records read like real API responses.
- **One query per block**, short, with bind variables (`:accountId`). Use `…` for long field lists.
- The panel says "mock data". Never put real records in it.

## Screen patterns and what sits behind them

| Screen pattern                     | Records and APIs                                                                                                                                                                            |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Invitation-only access             | Person Account with an access status; the invitation by a named user (role); Experience Cloud external user                                                                                 |
| Identity check, passwordless       | Experience Cloud headless passwordless login (SMS or email OTP); Mobile SDK for biometric unlock of the stored token                                                                        |
| Profile, preferences               | Person Account fields; preferred partner as a lookup                                                                                                                                        |
| Consents                           | `Individual`, `ContactPointTypeConsent` (per channel and purpose)                                                                                                                           |
| The customer's product             | `Asset` with `Product2`, configuration as custom fields or a code; with Automotive Cloud: `Vehicle` and `VehicleDefinition`                                                                 |
| Product images                     | `ContentVersion` linked to the asset, or a render service by configuration code                                                                                                             |
| Technical data                     | A custom spec object on `Product2` (`Technical_Spec__c`); product attributes only with Revenue Cloud                                                                                        |
| Journey, order and delivery status | `Order` / `OrderItem` status, or a custom milestone object for production and handover steps                                                                                                |
| Guides, manual, FAQ                | Knowledge (`Knowledge__kav`) with data categories per product; search via SOSL or the Knowledge API                                                                                         |
| Chat with a personal contact       | Enhanced Messaging for In-App and Web: `MessagingSession`, `ConversationEntry`; Omni-Channel routing to the assigned user                                                                   |
| Personal contact                   | `User` on the account team (`AccountTeamMember` with a role)                                                                                                                                |
| Requests, issues                   | `Case` with type and status; a lifecycle such as New → In progress (central) → In progress (local) → Closed                                                                                 |
| Jobs for field technicians         | With Field Service: `WorkOrder`, `ServiceAppointment`, `ServiceResource`, parts as `ProductConsumed`, Field Service mobile; without it: `WorkOrder` and `WorkOrderLineItem` (Service Cloud) |
| Appointments                       | `ServiceAppointment` and `WorkType` with Salesforce Scheduler or Field Service; without them `Event`, or a `Case` of type appointment                                                       |
| Events and invitations             | `Campaign`, `CampaignMember`                                                                                                                                                                |
| Loyalty, benefits                  | Loyalty Management: `LoyaltyProgramMember`, `LoyaltyMemberTier`, vouchers                                                                                                                   |
| Notifications                      | Push through the Mobile SDK, or Marketing Cloud journeys                                                                                                                                    |
| AI assistant                       | An Agentforce agent behind the chat, grounded in Knowledge and the customer's records                                                                                                       |

## By industry

| Industry               | Typical prototype                          | On the core (default)                                        | With the industry cloud, when licensed                        |
| ---------------------- | ------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------- |
| Automotive             | Owner app, waiting-phase companion         | `Asset`, `Product2`, custom milestones and specs; `Case`     | Automotive Cloud `Vehicle`, `VehicleDefinition`               |
| Manufacturing          | Customer or dealer portal, field companion | `Asset`, `Product2`, `Case`, `WorkOrder`                     | Manufacturing Cloud agreements; Field Service for technicians |
| Health and care        | Patient or care-team app                   | Person Account, `Case`, `Individual` and consent objects     | Health Cloud care plans, care team                            |
| Financial services     | Client app with a personal advisor         | Person Account, `AccountTeamMember`, `Case`, custom holdings | Financial Services Cloud financial accounts                   |
| Consumer goods, retail | Member app                                 | `Order`, `Case`, custom membership                           | Loyalty Management tiers and vouchers                         |

## The README's "path to a real implementation"

Close the loop in the README: one bullet per area - identity, data, content, interaction, app shell (Mobile SDK native app, a PWA, or an Experience Cloud LWR site; a React UI bundle on Salesforce Multi-Framework) - naming what replaces the mock data.
