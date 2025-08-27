<template>
  <q-card>
    <q-img src="https://via.placeholder.com/400x200" alt="Sample Image" />
    <q-card-section>
      <q-form @submit="onSubmit">
        <q-input filled v-model="form.name" label="Name" />
        <q-input filled v-model="form.email" label="Email" type="email" />
        <q-btn type="submit" label="Submit" color="primary" />
      </q-form>
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  data() {
    return {
      form: {
        name: '',
        email: ''
      }
    }
  },
  methods: {
    onSubmit() {
      // handle form submission
      console.log(this.form)
    }
  }
}
</script>
