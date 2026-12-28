import { useState } from 'react'
import './index.css'

const menu = [
  { name: 'Overview', icon: '🏠' },
  { name: 'CI/CD Pipeline', icon: '🔄' },
  { name: 'Docker', icon: '🐳' },
  { name: 'Kubernetes', icon: '☸️' },
  { name: 'Infrastructure', icon: '🏗️' },
  { name: 'Monitoring', icon: '📊' },
  { name: 'Security', icon: '🛡️' },
]

const tools = [
  { name: 'GitHub Actions', category: 'CI/CD', icon: '🐙', color: 'pink', status: 'Configured' },
  { name: 'Jenkins', category: 'CI/CD', icon: '⚙️', color: 'orange', status: 'Configured' },
  { name: 'Docker', category: 'Containers', icon: '🐳', color: 'blue', status: 'Configured' },
  { name: 'Kubernetes', category: 'Orchestration', icon: '☸️', color: 'purple', status: 'Planned' },
  { name: 'Terraform', category: 'Infrastructure', icon: '🏗️', color: 'pink', status: 'Planned' },
  { name: 'Ansible', category: 'Automation', icon: '🔧', color: 'red', status: 'Planned' },
  { name: 'Prometheus', category: 'Monitoring', icon: '🔥', color: 'yellow', status: 'Planned' },
  { name: 'Grafana', category: 'Monitoring', icon: '📈', color: 'green', status: 'Planned' },
]

const pages = {
  'CI/CD Pipeline': {
    icon: '🔄',
    description: 'Automate application building, testing and deployment.',
    cards: [
      ['🐙', 'GitHub Actions', 'Automated CI/CD workflows', 'Configured'],
      ['⚙️', 'Jenkins', 'Continuous integration and delivery', 'Configured'],
      ['🔨', 'Build Stage', 'Application build process', 'Planned'],
      ['🧪', 'Testing Stage', 'Automated application testing', 'Planned'],
    ],
  },
  Docker: {
    icon: '🐳',
    description: 'Build, manage and run application containers.',
    cards: [
      ['🐳', 'Docker Engine', 'Container platform', 'Configured'],
      ['📦', 'Docker Images', 'Application image management', 'Planned'],
      ['🔗', 'Docker Compose', 'Multi-container management', 'Planned'],
      ['🌐', 'Container Network', 'Container communication', 'Planned'],
    ],
  },
  Kubernetes: {
    icon: '☸️',
    description: 'Manage and orchestrate containerized applications.',
    cards: [
      ['☸️', 'Kubernetes Cluster', 'Container orchestration', 'Planned'],
      ['🚀', 'Deployments', 'Application deployments', 'Planned'],
      ['🔌', 'Services', 'Application networking', 'Planned'],
      ['📈', 'Scaling', 'Manage application replicas', 'Planned'],
    ],
  },
  Infrastructure: {
    icon: '🏗️',
    description: 'Automate infrastructure provisioning and configuration.',
    cards: [
      ['🏗️', 'Terraform', 'Infrastructure as Code', 'Planned'],
      ['🔧', 'Ansible', 'Configuration management', 'Planned'],
      ['🖥️', 'Linux Server', 'Server environment', 'Configured'],
      ['☁️', 'Cloud Infrastructure', 'Cloud deployment environment', 'Planned'],
    ],
  },
  Monitoring: {
    icon: '📊',
    description: 'Monitor application and infrastructure performance.',
    cards: [
      ['🔥', 'Prometheus', 'Metrics collection', 'Planned'],
      ['📈', 'Grafana', 'Monitoring dashboards', 'Planned'],
      ['🚨', 'Alertmanager', 'Alert management', 'Planned'],
      ['📋', 'Logs', 'Centralized log monitoring', 'Planned'],
    ],
  },
  Security: {
    icon: '🛡️',
    description: 'Add security checks to the development workflow.',
    cards: [
      ['🔍', 'Trivy', 'Container vulnerability scanning', 'Planned'],
      ['📊', 'SonarQube', 'Code quality analysis', 'Planned'],
      ['🛡️', 'OWASP ZAP', 'Web application security testing', 'Planned'],
      ['🔐', 'Security Checks', 'Automated security validation', 'Planned'],
    ],
  },
}

function Overview() {
  return (
    <>
      <section className="welcome">
        <div>
          <span className="welcome-tag">DEVOPS AUTOMATION PLATFORM</span>
          <h2>Welcome to DevOpsX! 👋</h2>
          <p>Build, deploy, automate and monitor your applications in one place.</p>
        </div>
        <div className="welcome-art">🚀</div>
      </section>

      <section className="stats-grid">
        <div className="stat-card stat-blue">
          <div className="stat-top"><span>🧩</span><small>PROJECT</small></div>
          <h3>1</h3><p>Active Project</p>
        </div>
        <div className="stat-card stat-pink">
          <div className="stat-top"><span>🔧</span><small>TOOLS</small></div>
          <h3>8</h3><p>DevOps Tools</p>
        </div>
        <div className="stat-card stat-green">
          <div className="stat-top"><span>✅</span><small>CI/CD</small></div>
          <h3>2</h3><p>Configured Integrations</p>
        </div>
        <div className="stat-card stat-orange">
          <div className="stat-top"><span>📦</span><small>DEPLOYMENTS</small></div>
          <h3>0</h3><p>Live Deployments</p>
        </div>
      </section>

      <section className="section-heading">
        <div>
          <h2>DevOps Toolchain</h2>
          <p>Technologies used in the DevOpsX platform</p>
        </div>
        <span className="tool-count">8 Technologies</span>
      </section>

      <section className="tools-grid">
        {tools.map(tool => (
          <div className={`tool-card ${tool.color}`} key={tool.name}>
            <div className="tool-icon">{tool.icon}</div>
            <div className="tool-info">
              <h3>{tool.name}</h3>
              <p>{tool.category}</p>
            </div>
            <span className={`tool-status ${tool.status === 'Configured' ? 'configured' : 'planned'}`}>
              {tool.status}
            </span>
          </div>
        ))}
      </section>

      <section className="bottom-grid">
        <div className="panel">
          <h2>Automation Workflow</h2>
          <p className="panel-subtitle">Application delivery process</p>
          <div className="workflow">
            {['Code', 'Build', 'Test', 'Deploy', 'Monitor'].map((step, index) => (
              <div className="workflow-step" key={step}>
                <div className={`workflow-icon step-${index}`}>
                  {['💻', '🔨', '🧪', '🚀', '📊'][index]}
                </div>
                <strong>{step}</strong>
                {index !== 4 && <span className="workflow-arrow">→</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <h2>Project Information</h2>
          <p className="panel-subtitle">DevOpsX development progress</p>
          <div className="info-row"><span>Project</span><strong>DevOpsX</strong></div>
          <div className="info-row"><span>Environment</span><strong>Development</strong></div>
          <div className="info-row"><span>Platform</span><strong>Linux / Docker</strong></div>
          <div className="info-row"><span>Deployment</span><strong className="in-progress">In Progress</strong></div>
        </div>
      </section>
    </>
  )
}

function DetailPage({ name }) {
  const page = pages[name]

  return (
    <>
      <section className="welcome">
        <div>
          <span className="welcome-tag">DEVOPSX MODULE</span>
          <h2>{page.icon} {name}</h2>
          <p>{page.description}</p>
        </div>
        <div className="welcome-art">{page.icon}</div>
      </section>

      <section className="section-heading">
        <div>
          <h2>{name} Components</h2>
          <p>Tools and services in this module</p>
        </div>
        <span className="tool-count">{page.cards.length} Components</span>
      </section>

      <section className="tools-grid">
        {page.cards.map((card, index) => (
          <div className={`tool-card ${['blue', 'pink', 'green', 'orange'][index]}`} key={card[1]}>
            <div className="tool-icon">{card[0]}</div>
            <div className="tool-info">
              <h3>{card[1]}</h3>
              <p>{card[2]}</p>
            </div>
            <span className={`tool-status ${card[3] === 'Configured' ? 'configured' : 'planned'}`}>
              {card[3]}
            </span>
          </div>
        ))}
      </section>

      <section className="panel">
        <h2>Module Information</h2>
        <p className="panel-subtitle">Development and implementation status</p>
        <div className="info-row"><span>Module</span><strong>{name}</strong></div>
        <div className="info-row"><span>Project</span><strong>DevOpsX</strong></div>
        <div className="info-row"><span>Environment</span><strong>Development</strong></div>
        <div className="info-row"><span>Status</span><strong className="in-progress">In Progress</strong></div>
      </section>
    </>
  )
}

function App() {
  const [active, setActive] = useState('Overview')

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">D</div>
          <div>
            <h2>DevOpsX</h2>
            <span>Automation Platform</span>
          </div>
        </div>

        <p className="menu-label">MAIN MENU</p>

        <nav>
          {menu.map(item => (
            <button
              key={item.name}
              className={active === item.name ? 'nav-item active' : 'nav-item'}
              onClick={() => setActive(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-avatar">MK</div>
          <div>
            <strong>Maryam Khanum</strong>
            <span>Junior DevOps Engineer</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / {active}</p>
            <h1>{active === 'Overview' ? 'Dashboard Overview' : active}</h1>
          </div>
          <div className="top-status">
            <span className="status-dot"></span>
            Project Workspace
          </div>
        </header>

        {active === 'Overview'
          ? <Overview />
          : <DetailPage name={active} />
        }

        <footer>© 2026 DevOpsX · Built with ❤️ by Maryam Khanum</footer>
      </main>
    </div>
  )
}

export default App
