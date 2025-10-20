import { useState } from 'react'

function Experience() {
  const [openIndex, setOpenIndex] = useState(null)

  const experiences = [
    {
      company: "Convergence Health",
      role: "Product & Data Intelligence Analyst",
      location: "Phoenix, AZ",
      period: "Jun 2025 – Present",
      projects: [
        {
          title: "HIPAA-Compliant Website Platform",
          points: [
            "Led the design and implementation of a HIPAA-compliant, multi-location website to centralize patient scheduling, provider discovery, and service information while ensuring end-to-end data security.",
            "Partnered with compliance and engineering teams to deploy encrypted data transfer, secure authentication, and content validation workflows that met CMS and ADA accessibility standards.",
            "Enhanced patient engagement and operational transparency, resulting in a 22% reduction in inbound administrative calls and improved self-service adoption."
          ]
        },
        {
          title: "Risk Detection Model for Implant Cost Variations",
          points: [
            "Developed and deployed a machine learning model using Random Forest and Isolation Forest algorithms on 10K+ implant cost transactions to identify anomalies in vendor pricing and utilization.",
            "Collaborated with finance and surgical teams to analyze flagged outliers, uncovering 150+ high-cost surgical cases and identifying $200K+ in potential recoverable savings.",
            "Built automated alerts and reporting logic to proactively monitor cost deviations and prevent margin leakage."
          ]
        },
        {
          title: "Financial Analytics & Operational Control Dashboards",
          points: [
            "Designed and launched Power BI dashboards consolidating negative margin, quality, and compliance metrics across multiple surgical centers, giving executives real-time visibility into high-risk areas.",
            "Conducted root cause analysis on recurring financial discrepancies, uncovering inefficiencies in supply usage, billing, and claim submission cycles.",
            "Partnered with leadership to define data validation rules, escalation thresholds, and remediation workflows, standardizing financial reporting across departments.",
            "Improved operational oversight and data consistency, reducing manual reconciliation time by 40% and driving data-driven decision-making at the executive level."
          ]
        },
        {
          title: "Standardized SOP & Data-Control Framework",
          points: [
            "Created standard operating procedures (SOPs) and data-control frameworks across 5+ finance and surgical workflows, ensuring consistency, accountability, and audit readiness.",
            "Defined control checkpoints, review hierarchies, and validation standards to reduce error frequency and mitigate process-level fraud risks.",
            "Collaborated with cross-functional teams to automate compliance checks within reporting pipelines, strengthening governance and long-term maintainability."
          ]
        }
      ]
    },
    {
      company: "Nugig (Northeastern University)",
      role: "Product Manager & Data Scientist (Co-op)",
      location: "Boston, MA",
      period: "Jul 2024 – Dec 2024",
      projects: [
        {
          title: "AI-Powered Gig Matching Platform",
          points: [
            "Led the development of an AI-driven gig recommendation system that matched students and alumni with short-term projects based on skill similarity, experience, and historical success rates.",
            "Partnered with engineering and data science teams to refine matching algorithms using NLP-based profile parsing and weighted skill scoring.",
            "Designed user research experiments and conducted feedback sessions to identify friction points in job discovery, leading to a 28% increase in gig engagement and match conversion.",
            "Collaborated with design to simplify onboarding flows and create intuitive dashboards for both employers and freelancers.",
            <a key="paper" href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5437196" target="_blank" rel="noopener noreferrer" style={{ color: '#b19cd9', textDecoration: 'none', fontWeight: '500' }}>
              Research: AI-Enabled Job Markets & Market Participation →
            </a>
          ]
        },
        {
          title: "Finix Payments & Compliance Infrastructure",
          points: [
            "Integrated Finix's embedded payments platform into Nugig's ecosystem, implementing an escrow-based fund flow to ensure secure and auditable transactions between employers and students.",
            "Connected KYC and AML verification APIs to validate compliance before disbursement, achieving 100% payout verification and eliminating manual risk review.",
            "Implemented rule-based validation for suspected fraud and compliance violations, preventing noncompliant transactions and reducing payout errors by 35%.",
            "Partnered with Finix and internal teams to define merchant onboarding, payout triggers, and compliance workflows, ensuring alignment with federal financial regulations."
          ]
        },
        {
          title: "Market Analysis, Product Documentation & Launch Readiness",
          points: [
            "Conducted competitive market research on peer-to-peer and freelancing platforms to guide product roadmap decisions for gig engagement, pricing, and retention.",
            "Created comprehensive product documentation, including API specs, workflow diagrams, user journeys, and release notes, ensuring technical and business alignment.",
            "Developed wireframes and feature briefs to streamline sprint planning, balancing feature feasibility with user needs and engineering constraints.",
            "Coordinated with stakeholders to manage launch timelines, conduct QA sessions, and finalize release artifacts for executive approval."
          ]
        }
      ]
    },
    {
      company: "Deloitte US",
      role: "Technology Analyst – Performance Management Systems",
      location: "Hyderabad, India",
      period: "Jan 2021 – Dec 2022",
      projects: [
        {
          title: "RPM Platform Modernization (Reinventing Performance Management)",
          points: [
            "Played a key role in modernizing Deloitte's internal RPM platform for 415K+ employees, migrating the admin interface to Angular 12 for improved performance and accessibility.",
            "Acted as product liaison between HR, design, and development teams, translating business requirements into technical deliverables and prioritizing features aligned with leadership KPIs.",
            "Enhanced UI responsiveness and page load efficiency, reducing dashboard latency by 30+ seconds, directly improving usability and adoption.",
            "Received the GEM Award for leading the delivery of a high-impact product upgrade aligned with Deloitte's global talent management strategy."
          ]
        },
        {
          title: "Performance Data & Compliance Analytics",
          points: [
            "Designed and optimized Tableau dashboards visualizing performance KPIs, SLA adherence, and process compliance for global leadership.",
            "Partnered with internal audit and data governance teams to define control checkpoints, escalation paths, and process documentation that ensured regulatory alignment.",
            "Implemented error logging and incident monitoring workflows to track and resolve recurring data discrepancies, improving audit readiness and data accuracy.",
            "Automated A/B testing analytics and KPI reporting, improving the feedback loop between talent performance outcomes and HR decision-making by 25%."
          ]
        },
        {
          title: "Change Management & Adoption Enablement",
          points: [
            "Collaborated with global HR and technology stakeholders to define training plans, release timelines, and user communication strategies for new feature rollouts.",
            "Coordinated feedback collection during pilot phases and used adoption data to refine rollout sequencing across geographies.",
            "Supported the development of documentation and knowledge resources that improved post-launch support efficiency by 20%."
          ]
        }
      ]
    },
    {
      company: "Deloitte Consulting (Intern)",
      role: "Data Analytics Intern – Global Technology Services",
      location: "Hyderabad, India",
      period: "Jan 2020 – Mar 2020",
      projects: [
        {
          title: "Data Infrastructure & Quality Assurance",
          points: [
            "Executed SQL-based ETL and data validation pipelines, reducing KPI discrepancies by 40% and improving data reliability for performance dashboards.",
            "Partnered with data engineers to enhance data infrastructure and reporting workflows used in performance and compliance analysis.",
            "Contributed to internal risk management reviews by identifying recurring process gaps and recommending automation opportunities for quality assurance."
          ]
        }
      ]
    }
  ]

  const toggleExperience = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        
        <div className="experience-list">
          {experiences.map((exp, index) => (
            <div key={index} className={`experience-item ${openIndex === index ? 'open' : ''}`}>
              <div className="experience-header" onClick={() => toggleExperience(index)}>
                <div className="experience-info">
                  <h3 className="experience-company">{exp.company}</h3>
                  <p className="experience-role">{exp.role}</p>
                  <p className="experience-meta">{exp.location} | {exp.period}</p>
                </div>
                <div className="experience-toggle">
                  {openIndex === index ? '−' : '+'}
                </div>
              </div>
              
              {openIndex === index && (
                <div className="experience-content">
                  {exp.projects.map((project, pIndex) => (
                    <div key={pIndex} className="project-detail">
                      <h4 className="project-title">{project.title}</h4>
                      <ul className="project-points">
                        {project.points.map((point, pointIndex) => (
                          <li key={pointIndex}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
