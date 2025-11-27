<template>
  <div class="max-w-xl mx-auto p-6 bg-white rounded-2xl shadow">
    <h2 class="text-2xl font-bold mb-4 text-center">Agregar Orden</h2>

    <form @submit.prevent="submitOrder" class="space-y-4">
      <div class="grid grid-cols-2 gap-4">
        <input v-model="order.userName" type="text" placeholder="Usuario" class="input" />
        <input v-model.number="order.totalPrice" type="number" placeholder="Precio total" class="input" />
        <input v-model="order.firstName" type="text" placeholder="Nombre" class="input" />
        <input v-model="order.lastName" type="text" placeholder="Apellido" class="input" />
        <input v-model="order.emailAddress" type="email" placeholder="Correo electrónico" class="input col-span-2" />
        <input v-model="order.addressLine" type="text" placeholder="Dirección" class="input col-span-2" />
        <input v-model="order.country" type="text" placeholder="País" class="input" />
        <input v-model="order.state" type="text" placeholder="Estado" class="input" />
        <input v-model="order.zipCode" type="text" placeholder="Código postal" class="input" />
        <input v-model="order.cardName" type="text" placeholder="Nombre en tarjeta" class="input" />
        <input v-model="order.cardNumber" type="text" placeholder="Número de tarjeta" class="input" />
        <input v-model="order.expiration" type="text" placeholder="Expiración (MM/AA)" class="input" />
        <input v-model="order.cvv" type="text" placeholder="CVV" class="input" />
        <input v-model.number="order.paymentMethod" type="number" placeholder="Método de pago" class="input col-span-2" />
      </div>

      <button
        type="submit"
        class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        :disabled="loading"
      >
        {{ loading ? "Enviando..." : "Agregar Orden" }}
      </button>
    </form>

    <p v-if="message" class="text-center mt-4 text-green-600">{{ message }}</p>
    <p v-if="error" class="text-center mt-4 text-red-600">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

// Cambia esto por la URL de tu microservicio
const API_URL = "http://localhost:5000/api/v1/order";

const order = ref({
  userName: "",
  totalPrice: 0,
  firstName: "",
  lastName: "",
  emailAddress: "",
  addressLine: "",
  country: "",
  state: "",
  zipCode: "",
  cardName: "",
  cardNumber: "",
  expiration: "",
  cvv: "",
  paymentMethod: 1,
});

const loading = ref(false);
const message = ref("");
const error = ref("");

const submitOrder = async () => {
  loading.value = true;
  message.value = "";
  error.value = "";

  try {
    const response = await axios.post(API_URL, order.value);
    message.value = "Orden enviada correctamente ✅";
    console.log(response.data);
  } catch (err) {
    error.value = "Error al enviar la orden ❌";
    console.error(err);
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.input {
  @apply border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-blue-400;
}
</style>
