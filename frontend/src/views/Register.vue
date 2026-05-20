<template>
    <v-container>
        <v-row justify="center">
            <v-col cols="12" md="6">
                <v-card>
                    <v-card-title>Register</v-card-title>
                    <v-card-text>
                        <v-form ref="formRef" v-model="isValid" @submit.prevent="handleSubmit">
                            <v-text-field
                                v-model="name"
                                label="Name"
                                prepend-inner-icon="mdi-account"
                                :rules="nameRules"
                                required
                            />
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
                            <v-text-field
                                v-model="confirmPassword"
                                label="Confirm Password"
                                :type="showConfirmPassword ? 'text' : 'password'"
                                prepend-inner-icon="mdi-lock-check"
                                :append-inner-icon="showConfirmPassword ? 'mdi-eye' : 'mdi-eye-off'"
                                :rules="confirmPasswordRules"
                                required
                                @click:append-inner="showConfirmPassword = !showConfirmPassword"
                            />
                            <v-btn
                                type="submit"
                                color="primary"
                                block
                                :loading="loading"
                                :disabled="!isValid"
                            >
                                Register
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
import { signup } from '@/api/auth/auth'
import { useRouter } from 'vue-router'

const router = useRouter()
const formRef = ref()
const isValid = ref(false)
const loading = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')

const nameRules = [
    (v: string) => !!v || 'Name is required',
    (v: string) => v.length >= 2 || 'Name must be at least 2 characters',
]

const emailRules = [
    (v: string) => !!v || 'Email is required',
    (v: string) => /.+@.+\..+/.test(v) || 'Email must be valid',
]

const passwordRules = [
    (v: string) => !!v || 'Password is required',
    (v: string) => v.length >= 6 || 'Password must be at least 6 characters',
]

const confirmPasswordRules = [
    (v: string) => !!v || 'Please confirm your password',
    (v: string) => v === password.value || 'Passwords do not match',
]

const handleSubmit = async () => {
    const { valid } = await formRef.value.validate()
    if (!valid) return
    if(password.value !== confirmPassword.value) {
        alert('Passwords do not match')
        return
    }
    loading.value = true
    try {

        const response = await signup(email.value, password.value, name.value)
        if (response.success) {
            router.push('/login')
        } else {
            alert(response.errors.map((error: any) => error.msg).join(', '))
        }
    } catch (error) {
        console.error(error)
        alert('Registration failed')
    } finally {
        loading.value = false
    }
}
</script>
