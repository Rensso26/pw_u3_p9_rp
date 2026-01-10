<template>
  <h2>Hola Mundo</h2>
  <h1>Consultando los datos del estudiante</h1>
  <h3 v-if="idEstudiante">{{ idEstudiante }}</h3>
  <button @click="mostrar()">Mostrar id</button>
</template>

<script>
export default {
  data() {
    return {
      idEstudiante: null,
    };
  },
     created() {
       console.log(this.$route.params.id);
       console.log(this.$route);
       console.log(this.$route.query.anio);
       console.log(this.$route.query.mes);
       console.log(this.$route.query.apellido);
    //    this.idEstudiante = this.$route.params.id;
     },
  methods: {
    mostrar() {
      this.idEstudiante = this.$route.params.id;
      console.log(this.idEstudiante);
    },
  },
};
</script>

<style scoped>
</style>