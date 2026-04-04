# User Stories

## As a user *I* should be able to *register an idea* I want *other people* to *vote for*.

> Use Cases | System Actions | Business Intents | Application Layer
- Register an idea
- Vote for an idea

> Business Concepts | Domain
- Idea
- Vote

> What's needed from the outside? | Ports/Interfaces
- Idea repo
- Vote repo

> How can I do it? | Adapters
- HTTP
- React

> Nouns | Domains
- User
- Idea
- Votes

> Verbs | Use Cases
- Register
- Vote

> What rules matter? | Domain behavior
-	an idea must have content
-	a user can vote only once per idea
-	ideas are ranked by vote count

> What external things are needed? | Ports
-	save ideas
-	save votes
-	retrieve ranked ideas