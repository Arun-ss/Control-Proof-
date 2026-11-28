# ControlProof

## Project Title and Description
**ControlProof** is a threat intelligence and connected database project designed to parse and normalize indicators of compromise (IoCs), apply deterministic blind hashing (`SCRUM-11`), and store structured threat/indicator data with MongoDB Atlas schemas and indexing (`SCRUM-10`, `SCRUM-12`).

## Project Objectives
- Parse and normalize IPv4, domain, URL, and hash IoCs reliably.
- Generate deterministic SHA-256 blind hash identifiers for privacy-preserving correlation.
- Define MongoDB Atlas collections, schemas, and TTL/aggregation indexes for threat intelligence workflows.
- Coordinate development and version control using Jira, Git branching/merging, and GitHub Pull Requests.

## Technologies Used
- **Language & Runtime:** Python 3
- **Database:** MongoDB Atlas
- **Version Control & Collaboration:** Git, GitHub
- **Project Management:** Jira

## Team Member Contributions
- **Arun:** IoC parsing/normalization (`SCRUM-10`), SHA-256 deterministic blind hashing (`SCRUM-11`), MongoDB Atlas schemas and TTL/aggregation indexes (`SCRUM-12`), Git workflow, and Pull Request management.
- **Rishi:** Semester project collaboration and module development contributions.
- **Ann:** Semester project collaboration, testing, and documentation support.

## Instructions to Run the Application
1. Clone the repository:
   ```bash
   git clone [https://github.com/Arun-ss/Control-Proof-.git](https://github.com/Arun-ss/Control-Proof-.git)
   cd Control-Proof-