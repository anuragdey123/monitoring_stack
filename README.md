# Monitoring Stack

A complete monitoring stack with Prometheus, Alertmanager, Grafana, Node Exporter, and a sample Node.js application.

## Components

- **Prometheus**: Collects and stores metrics
- **Alertmanager**: Handles alerts from Prometheus
- **Grafana**: Visualization and dashboards
- **Node Exporter**: Collects system metrics
- **Node.js App**: Sample application exposing custom metrics

## Prerequisites

- Docker
- Docker Compose

## Getting Started

1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd monitoring_stack
   ```

2. Start the monitoring stack:
   ```bash
   docker-compose up -d --build
   ```

3. Access the services:
   - **Prometheus**: http://localhost:9090
   - **Grafana**: http://localhost:3000 (admin/admin)
   - **Alertmanager**: http://localhost:9093
   - **Node.js App**: http://localhost:3001

## Dashboard

Grafana comes pre-configured with a dashboard that includes:
- CPU Usage
- Memory Usage
- Network I/O
- HTTP Request Rate

## Alerting

Alertmanager is pre-configured with the following alerts:
- High CPU Usage (>80% for 2 minutes)
- High Memory Usage (>80% for 2 minutes)

To configure alert notifications, update the `alertmanager/config.yml` file with your preferred notification channels.

## Customization

- **Add more dashboards**: Place JSON files in the `grafana/dashboards` directory
- **Add more alerts**: Update `prometheus/alert_rules.yml`
- **Add more scrape targets**: Update `prometheus/prometheus.yml`

## Stopping the Stack

To stop all services:
```bash
docker-compose down
```

## License

MIT
