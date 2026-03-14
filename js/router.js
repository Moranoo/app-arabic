// Simple hash-based SPA router
export class Router {
  constructor() {
    this.routes = [];
    this.currentCleanup = null;
    window.addEventListener('hashchange', () => this.resolve());
  }

  add(pattern, handler) {
    // Convert pattern like '/level/:id' to regex
    const paramNames = [];
    const regexStr = pattern.replace(/:(\w+)/g, (_, name) => {
      paramNames.push(name);
      return '([^/]+)';
    });
    this.routes.push({
      regex: new RegExp(`^${regexStr}$`),
      paramNames,
      handler
    });
    return this;
  }

  resolve() {
    const fullHash = window.location.hash.slice(1) || '/';
    const [hashPath] = fullHash.split('?'); // Ignore query parameters for routing

    // Cleanup previous view
    if (this.currentCleanup && typeof this.currentCleanup === 'function') {
      this.currentCleanup();
      this.currentCleanup = null;
    }

    for (const route of this.routes) {
      const match = hashPath.match(route.regex);
      if (match) {
        const params = {};
        route.paramNames.forEach((name, i) => {
          params[name] = decodeURIComponent(match[i + 1]);
        });
        
        // Reset scroll position to top when navigating to a new route
        window.scrollTo(0, 0);
        
        this.currentCleanup = route.handler(params) || null;
        return;
      }
    }

    // Fallback to home
    window.location.hash = '#/';
  }

  navigate(path) {
    window.location.hash = `#${path}`;
  }

  start() {
    this.resolve();
  }
}
