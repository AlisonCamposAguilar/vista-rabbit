<template>
  <div class="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
    <div class="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-8">

      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-3xl font-bold text-gray-800 flex items-center gap-2">
          📡 Órdenes en Tiempo Real
        </h2>
        <span class="px-3 py-1 text-sm rounded-full font-medium"
          :class="isConnected ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'">
          {{ isConnected ? 'Conectado' : 'Desconectado' }}
        </span>
      </div>

      <!-- Historial -->
      <div v-if="history.length > 0" class="mb-8">
        <h3 class="text-xl font-bold text-gray-700 mb-3">📜 Historial de Órdenes</h3>

        <ul class="space-y-3 max-h-72 overflow-y-auto border rounded-xl p-4 bg-gray-50">
          <li v-for="(msg, index) in history" :key="index" class="border rounded-xl p-3 bg-white">
            <div class="text-gray-800 font-semibold mb-1">
              Orden de: {{ msg.FirstName }} {{ msg.LastName }}
            </div>
            <p class="text-sm text-gray-600"><strong>Usuario:</strong> {{ msg.UserName }}</p>
            <p class="text-sm text-gray-600"><strong>Total:</strong> ${{ msg.TotalPrice }}</p>
          </li>
        </ul>
      </div>

      <!-- Estado vacío solo si tampoco hay historial -->
      <div v-if="messages.length === 0 && history.length === 0"
        class="text-center text-gray-500 py-12 border-2 border-dashed rounded-lg">
        <p class="text-lg">Esperando mensajes de RabbitMQ...</p>
      </div>

      <!-- Lista de mensajes en tiempo real -->
      <transition-group name="fade" tag="ul" class="space-y-4">
        <li v-for="msg in messages" :key="msg._id"
          class="border rounded-xl p-5 bg-green-50 hover:bg-green-100 transition-all shadow-sm">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm text-gray-500">#{{ messages.indexOf(msg) + 1 }}</span>
            <span class="text-xs font-medium bg-indigo-100 text-indigo-700 px-2 py-1 rounded-lg">
              {{ msg.EventType || 'Evento' }}
            </span>
          </div>

          <div class="text-gray-800 font-semibold mb-1">
            Nueva Orden: {{ msg.FirstName }} {{ msg.LastName }}
          </div>

          <div class="grid grid-cols-2 gap-2 text-sm text-gray-600">
            <p><strong>Usuario:</strong> {{ msg.UserName }}</p>
            <p><strong>Total:</strong> ${{ msg.TotalPrice }}</p>
          </div>

          <p class="text-xs text-gray-400 mt-3">
            📅 {{ formatDate(msg.EventDate) }}
          </p>
        </li>
      </transition-group>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import * as signalR from "@microsoft/signalr";

const SIGNALR_URL = "http://localhost:5091/orderHub";
const messages = ref([]);
const history = ref([]);
const isConnected = ref(false);
let connection;
let messageCounter = 0;

onMounted(async () => {

  connection = new signalR.HubConnectionBuilder()
    .withUrl(SIGNALR_URL)
    .withAutomaticReconnect()
    .configureLogging(signalR.LogLevel.Information)
    .build();

  connection.on("ReceiveMessage", (message) => {
    try {
      let parsed;
      if (typeof message === "string") {
        try {
          parsed = JSON.parse(message);
        } catch {
          console.warn("⚠️ Mensaje no es JSON válido:", message);
          parsed = { content: message };
        }
      } else {
        parsed = message;
      }

      // Agregar ID único para la transición
      parsed._id = messageCounter++;
      messages.value.unshift(parsed);
    } catch (err) {
      console.error("❌ Error procesando mensaje:", err);
    }
  });

  connection.onreconnected(() => (isConnected.value = true));
  connection.onclose(() => (isConnected.value = false));

  try {
    await connection.start();
    isConnected.value = true;
  } catch (err) {
    console.error("❌ Error al conectar a SignalR:", err);
  }
});

onUnmounted(async () => connection?.stop());

const formatDate = (date) => {
  return new Date(date).toLocaleString();
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
