import { Component } from "preact/compat";
import type { ComponentChildren } from "preact";
import { useLang } from "@/lib/i18n";

interface BoundaryCopy {
  title: string;
  text: string;
  retry: string;
  reload: string;
}

interface Props {
  children: ComponentChildren;
  copy: BoundaryCopy;
}

interface State {
  hasError: boolean;
}

class CatalogErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: unknown) {
    console.error("Catalog rendering failed", error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="app-shell">
        <main className="container main">
          <section className="error-state" role="alert">
            <h1>{this.props.copy.title}</h1>
            <p>{this.props.copy.text}</p>
            <div className="error-state__actions">
              <button
                type="button"
                className="button button--primary"
                onClick={() => this.setState({ hasError: false })}
              >
                {this.props.copy.retry}
              </button>
              <button
                type="button"
                className="button button--quiet"
                onClick={() => window.location.reload()}
              >
                {this.props.copy.reload}
              </button>
            </div>
          </section>
        </main>
      </div>
    );
  }
}

export default function ErrorBoundary({ children }: { children: ComponentChildren }) {
  const { t } = useLang();
  return (
    <CatalogErrorBoundary
      copy={{
        title: t("error.title"),
        text: t("error.text"),
        retry: t("error.retry"),
        reload: t("error.reload"),
      }}
    >
      {children}
    </CatalogErrorBoundary>
  );
}
