
import {
  Activity,
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  CarFront,
  ChevronDown,
  CircleHelp,
  FileText,
  LayoutDashboard,
  LogOut,
  Plus,
  Settings,
  Wallet,
} from "lucide-react";
import "./App.css";

const transactions: {
  title: string;
  category: string;
  date: string;
  value: number;
  type: string;
  icon: typeof ArrowDownLeft;
}[] = [];

const chartData: {
  day: string;
  income: number;
  expense: number;
}[] = [];

const money = (value: number) =>
  value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

function App() {
  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.value, 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.value, 0);

  const balance = totalIncome - totalExpenses;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Wallet size={22} />
          </div>
          <span>
            Driver<span className="brand-light">Finance</span>
          </span>
        </div>

        <div className="menu-label">MENU PRINCIPAL</div>

        <nav className="navigation">
          <a className="nav-item active" href="#">
            <LayoutDashboard size={19} /> Dashboard
          </a>
          <a className="nav-item" href="#">
            <Activity size={19} /> Lançamentos
          </a>
          <a className="nav-item" href="#">
            <CarFront size={19} /> Meu veículo
          </a>
          <a className="nav-item" href="#">
            <FileText size={19} /> Comprovantes
          </a>
        </nav>

        <div className="menu-label tools-label">PREFERÊNCIAS</div>

        <nav className="navigation">
          <a className="nav-item" href="#">
            <Settings size={19} /> Configurações
          </a>
          <a className="nav-item" href="#">
            <CircleHelp size={19} /> Ajuda e suporte
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">LD</div>
            <div className="profile-info">
              <strong>Luiz</strong>
              <span>Motorista</span>
            </div>
            <button className="icon-button" aria-label="Sair">
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="mobile-brand">
            <Wallet size={21} /> DriverFinance
          </div>

          <div className="breadcrumb">
            Visão geral <span>/</span> Dashboard
          </div>

          <div className="top-actions">
            <button
              className="icon-button notification"
              aria-label="Notificações"
            >
              <Bell size={19} />
            </button>
            <div className="top-avatar">LD</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">SEU PAINEL FINANCEIRO</p>
              <h1>Olá, Luiz 👋</h1>
              <p className="subtitle">
                Aqui está o resumo da sua vida financeira.
              </p>
            </div>

            <button className="primary-button">
              <Plus size={18} /> Novo lançamento
            </button>
          </section>

          <section className="summary-grid">
            <article className="summary-card balance-card">
              <div className="card-heading">
                <span>Saldo do período</span>
                <div className="metric-icon purple">
                  <Wallet size={19} />
                </div>
              </div>
              <h2>{money(balance)}</h2>
              <div className="metric-foot">
                <span>Saldo das movimentações registradas</span>
              </div>
            </article>

            <article className="summary-card">
              <div className="card-heading">
                <span>Ganhos</span>
                <div className="metric-icon green">
                  <ArrowDownLeft size={19} />
                </div>
              </div>
              <h2>{money(totalIncome)}</h2>
              <div className="metric-foot">
                <span>Total de receitas cadastradas</span>
              </div>
            </article>

            <article className="summary-card">
              <div className="card-heading">
                <span>Despesas</span>
                <div className="metric-icon red">
                  <ArrowUpRight size={19} />
                </div>
              </div>
              <h2>{money(totalExpenses)}</h2>
              <div className="metric-foot">
                <span>Total de despesas cadastradas</span>
              </div>
            </article>

            <article className="summary-card">
              <div className="card-heading">
                <span>Lucro líquido</span>
                <div className="metric-icon blue">
                  <Activity size={19} />
                </div>
              </div>
              <h2>{money(balance)}</h2>
              <div className="metric-foot">
                <span>Ganhos menos despesas</span>
              </div>
            </article>
          </section>

          <section className="content-grid">
            <article className="panel chart-panel">
              <div className="panel-heading">
                <div>
                  <h3>Visão financeira</h3>
                  <p>Acompanhe seus ganhos e despesas</p>
                </div>

                <button className="period-button">
                  Esta semana <ChevronDown size={16} />
                </button>
              </div>

              {chartData.length === 0 ? (
                <div className="empty-state">
                  <Activity size={30} />
                  <strong>Seu gráfico financeiro aparecerá aqui</strong>
                  <span>
                    Assim que você cadastrar seus primeiros ganhos e
                    despesas, poderá acompanhar sua evolução financeira.
                  </span>
                </div>
              ) : (
                <>
                  <div className="chart-legend">
                    <span>
                      <i className="legend-dot income-dot" /> Ganhos
                    </span>
                    <span>
                      <i className="legend-dot expense-dot" /> Despesas
                    </span>
                  </div>

                  <div className="chart">
                    <div className="chart-y-labels">
                      <span>R$ 1.000</span>
                      <span>R$ 750</span>
                      <span>R$ 500</span>
                      <span>R$ 250</span>
                      <span>R$ 0</span>
                    </div>

                    <div className="chart-plot">
                      {[0, 1, 2, 3, 4].map((line) => (
                        <div className="grid-line" key={line} />
                      ))}

                      <div className="bar-groups">
                        {chartData.map((item) => (
                          <div className="bar-group" key={item.day}>
                            <div className="bars">
                              <div
                                className="bar income-bar"
                                style={{ height: `${item.income}%` }}
                              />
                              <div
                                className="bar expense-bar"
                                style={{ height: `${item.expense}%` }}
                              />
                            </div>
                            <span>{item.day}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </article>

            <article className="panel goal-panel">
              <div className="panel-heading">
                <div>
                  <h3>Meta semanal</h3>
                  <p>Organize seus objetivos financeiros</p>
                </div>
                <div className="metric-icon purple">
                  <Activity size={19} />
                </div>
              </div>

              <div className="empty-state">
                <Wallet size={30} />
                <strong>Nenhuma meta definida</strong>
                <span>
                  Quando você definir uma meta semanal, poderá acompanhar
                  seu progresso por aqui.
                </span>
              </div>
            </article>
          </section>

          <section className="panel transactions-panel">
            <div className="panel-heading">
              <div>
                <h3>Últimas movimentações</h3>
                <p>Confira suas receitas e despesas recentes</p>
              </div>

              <button className="text-button">
                Ver todas <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="transaction-list">
              {transactions.length === 0 ? (
                <div className="empty-state">
                  <FileText size={30} />
                  <strong>Nenhuma movimentação registrada</strong>
                  <span>
                    Seus ganhos e despesas aparecerão aqui quando você
                    começar a utilizar o Driver Finance.
                  </span>
                </div>
              ) : (
                transactions.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div className="transaction-row" key={index}>
                      <div className={`transaction-icon ${item.type}`}>
                        <Icon size={19} />
                      </div>

                      <div className="transaction-description">
                        <strong>{item.title}</strong>
                        <span>{item.category}</span>
                      </div>

                      <span className="transaction-date">{item.date}</span>

                      <strong className={`transaction-value ${item.type}`}>
                        {item.type === "income" ? "+" : "-"}{" "}
                        {money(item.value)}
                      </strong>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          <footer className="footer">
            Driver Finance <span>•</span> Controle financeiro inteligente
            para motoristas.
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
