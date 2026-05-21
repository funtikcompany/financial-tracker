<template>
    <v-container>
        <v-row justify="center">
            <v-col cols="12" md="6">
                <v-card>
                    <v-card-title>Login</v-card-title>
                    <v-card-text>
                        <v-form ref="formRef" v-model="isValid" @submit.prevent="handleSubmit">
                            <v-text-field
                                v-model="email"
                                label="Email"
                                type="email"
                                prepend-inner-icon="mdi-email"
                                :rules="emailRules"
                                required
                            />
                            <v-text-field
                                v-model="password"
                                label="Password"
                                :type="showPassword ? 'text' : 'password'"
                                prepend-inner-icon="mdi-lock"
                                :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                                :rules="passwordRules"
                                required
                                @click:append-inner="showPassword = !showPassword"
                            />
                            <v-btn
                                type="submit"
                                color="primary"
                                block
                                :loading="loading"
                                :disabled="!isValid"
                            >
                                Login
                            </v-btn>
                        </v-form>
                    </v-card-text>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()
const formRef = ref()
const isValid = ref(false)
const loading = ref(false)
const showPassword = ref(false)

const email = ref('')
const password = ref('')

const emailRules = [
    (v: string) => !!v || 'Email is required',
    (v: string) => /.+@.+\..+/.test(v) || 'Email must be valid',
]

const passwordRules = [
    (v: string) => !!v || 'Password is required',
    (v: string) => v.length >= 6 || 'Password must be at least 6 characters',
]

const handleSubmit = async () => {
    const { valid } = await formRef.value.validate()
    if (!valid) return

    loading.value = true
    try {
        const response = await auth.login(email.value, password.value)
        if (response.success) {
            router.push('/')
        } else {
            alert(response.error)
        }
    } finally {
        loading.value = false
    }
}
</script>
