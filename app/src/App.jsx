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

const pageData = {
  'CI/CD Pipeline': {
    icon: '🔄',
    description: 'Automate application building, testing and deployment.',
    items: [
      ['🐙', 'GitHub Actions', 'Automated CI/CD workflows', 'Configured'],
      ['⚙️', 'Jenkins', 'Continuous integration and delivery', 'Configured'],
      ['🔨', 'Build Stage', 'Application build process', 'Planned'],
      ['🧪', 'Testing Stage', 'Automated application testing', 'Planned'],
    ],
  },
  Docker: {
    icon: '🐳',
    description: 'Build, manage and run application containers.',
    items: [
      ['🐳', 'Docker Engine', 'Container platform', 'Configured'],
      ['📦', 'Docker Images', 'Application image management', 'Planned'],
      ['🔗', 'Docker Compose', 'Multi-container management', 'Planned'],
      ['🌐', 'Container Network', 'Container communication', 'Planned'],
    ],
  },
  Kubernetes: {
    icon: '☸️',
    description: 'Manage and orchestrate containerized applications.',
    items: [
      ['☸️', 'Kubernetes Cluster', 'Container orchestration', 'Planned'],
      ['🚀', 'Deployments', 'Application deployments', 'Planned'],
      ['🔌', 'Services', 'Application networking', 'Planned'],
      ['📈', 'Scaling', 'Manage application replicas', 'Planned'],
    ],
  },
  Infrastructure: {
    icon: '🏗️',
    description: 'Automate infrastructure provisioning and configuration.',
    items: [
      ['🏗️', 'Terraform', 'Infrastructure as Code', 'Planned'],
      ['🔧', 'Ansible', 'Configuration management', 'Planned'],
      ['🖥️', 'Linux Server', 'Server environment', 'Configured'],
      ['☁️', 'Cloud Infrastructure', 'Cloud deployment environment', 'Planned'],
    ],
  },
  Monitoring: {
    icon: '📊',
    description: 'Monitor application and infrastructure performance.',
    items: [
      ['🔥', 'Prometheus', 'Metrics collection', 'Planned'],
      ['📈', 'Grafana', 'Monitoring dashboards', 'Planned'],
      ['🚨', 'Alertmanager', 'Alert management', 'Planned'],
      ['📋', 'Centralized Logs', 'Log monitoring', 'Planned'],
    ],
  },
  Security: {
    icon: '🛡️',
    description: 'Add security checks to the development workflow.',
    items: [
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
        {[
          ['🧩', 'PROJECT', '1', 'Active Project', 'stat-blue'],
          ['🔧', 'TOOLS', '8', 'DevOps Tools', 'stat-pink'],
          ['✅', 'CI/CD', '2', 'CI/CD Integrations', 'stat-green'],
          ['📦', 'DEPLOYMENTS', '0', 'Live Deployments', 'stat-orange'],
        ].map(([icon, label, number, description, color]) => (
          <div className={`stat-card ${color}`} key={label}>
            <div className="stat-top"><span>{icon}</span><small>{label}</small></div>
            <h3>{number}</h3>
            <p>{description}</p>
          </div>
        ))}
      </section>

      <section className="section-heading">
        <div>
          <h2>DevOps Toolchain</h2>
          <p>Technologies used in the DevOpsX platform</p>
        </div>
        <span className="tool-count">8 Technologies</span>
      </section>

      <section className="tools-grid">
        {[
          ['🐙', 'GitHub Actions', 'CI/CD', 'Configured', 'pink'],
          ['⚙️', 'Jenkins', 'CI/CD', 'Configured', 'orange'],
          ['🐳', 'Docker', 'Containers', 'Configured', 'blue'],
          ['☸️', 'Kubernetes', 'Orchestration', 'Planned', 'purple'],
          ['🏗️', 'Terraform', 'Infrastructure', 'Planned', 'pink'],
          ['🔧', 'Ansible', 'Automation', 'Planned', 'red'],
          ['🔥', 'Prometheus', 'Monitoring', 'Planned', 'yellow'],
          ['📈', 'Grafana', 'Monitoring', 'Planned', 'green'],
        ].map(([icon, name, category, status, color]) => (
          <ToolCard key={name} icon={icon} name={name} category={category} status={status} color={color} />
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
          <InfoRow label="Project" value="DevOpsX" />
          <InfoRow label="Environment" value="Development" />
          <InfoRow label="Platform" value="Linux / Docker" />
          <InfoRow label="Deployment" value="In Progress" />
        </div>
      </section>
    </>
  )
}

function ToolCard({ icon, name, category, status, color = 'blue' }) {
  return (
    <div className={`tool-card ${color}`}>
      <div className="tool-icon">{icon}</div>
      <div className="tool-info">
        <h3>{name}</h3>
        <p>{category}</p>
      </div>
      <span className={`tool-status ${status === 'Configured' ? 'configured' : 'planned'}`}>
        {status}
      </span>
    </div>
  )
}

function InfoRow({ label, value }) {
  return (
    <div className="info-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function DetailPage({ name }) {
  const page = pageData[name]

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
        <span className="tool-count">{page.items.length} Components</span>
      </section>

      <section className="tools-grid">
        {page.items.map(([icon, title, description, status], index) => (
          <ToolCard
            key={title}
            icon={icon}
            name={title}
            category={description}
            status={status}
            color={['blue', 'pink', 'green', 'orange'][index]}
          />
        ))}
      </section>

      <section className="panel">
        <h2>{name} Information</h2>
        <p className="panel-subtitle">Module development progress</p>
        <InfoRow label="Module" value={name} />
        <InfoRow label="Project" value="DevOpsX" />
        <InfoRow label="Environment" value="Development" />
        <InfoRow label="Status" value="In Progress" />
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
