import { createApp } from 'vue';
import App from "./App.vue";
import './style.css';
import { AccountGatewayHttp } from './infra/gateway/AccountGateway';
import { AxiosAdapter, FetchAdapter } from './infra/http/HttpClient';

const app = createApp(App);
// const httpClient = new FetchAdapter();
const httpClient = new AxiosAdapter();
app.provide("accountGateway", new AccountGatewayHttp(httpClient));
app.mount('#app');
