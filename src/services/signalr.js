import * as signalR from "@microsoft/signalr";

const connection = new signalR.HubConnectionBuilder()
  .withUrl("http://localhost:5091/orderHub") // puerto de tu client-consumer
  .withAutomaticReconnect()
  .build();

export default connection;
