<script setup lang="ts">
    import { inject, ref } from 'vue';
    import AccountGateway from './infra/gateway/AccountGateway';
    import FormSignup from './domain/FormSignup';

    const accountGateway = inject("accountGateway") as AccountGateway;
    const form = ref(new FormSignup());
    form.value.register("confirmed", async (input: any) => {
        const output = await accountGateway.signup(input);
        form.value.accountId = output.accountId;
    });
</script>

<template>
    <div class="min-h-screen bg-gray-900 flex items-center justify-center p-4">
        <div class="bg-gray-800 rounded-lg shadow-lg shadow-black/30 p-8 w-full max-w-md border border-gray-700">
            <div class="mb-4 flex items-center justify-between">
                <span class="text-gray-400 font-medium">Step: </span>
                <span class="span-step text-lg font-bold text-blue-400">{{ form.step }}</span>
            </div>
            <div class="mb-4">
                <div class="flex items-center justify-between mb-1">
                    <span class="text-gray-400 text-sm" @click="form.populate()">Progress: </span>
                    <span class="span-progress text-sm font-medium text-gray-300">{{ form.getProgress() }}</span>
                </div>
                <div class="w-full bg-gray-700 rounded-full h-2">
                    <div class="bg-blue-500 h-2 rounded-full transition-all duration-300" :style="{ width: form.getProgress() + '%' }"></div>
                </div>
            </div>
            <div v-show="form.error" class="mb-4 p-3 bg-red-900/50 border border-red-700 rounded-md">
                <span class="text-red-400 text-sm">Error: </span>
                <span class="span-error text-red-300 text-sm font-medium">{{ form.error }}</span>
            </div>
            <div v-if="form.accountId" class="mb-4 p-3 bg-green-900/50 border border-green-700 rounded-md">
                <span class="text-green-400 text-sm">Success: </span>
                <span class="span-account-id text-green-300 text-sm font-medium">{{ form.accountId }}</span>
            </div>
            <div v-if="form.step === 1" class="space-y-4">
                <div>
                    <label class="block text-gray-300 text-sm font-medium mb-1">Name</label>
                    <input type="text" class="input-name w-full px-3 py-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-gray-100 placeholder-gray-500" v-model="form.name" />
                </div>
                <div>
                    <label class="block text-gray-300 text-sm font-medium mb-1">Email</label>
                    <input type="text" class="input-email w-full px-3 py-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-gray-100 placeholder-gray-500" v-model="form.email" />
                </div>
                <div>
                    <label class="block text-gray-300 text-sm font-medium mb-1">Document</label>
                    <input type="text" class="input-document w-full px-3 py-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-gray-100 placeholder-gray-500" v-model="form.document" />
                </div>
            </div>
            <div v-if="form.step === 2" class="space-y-4">
                <div>
                    <label class="block text-gray-300 text-sm font-medium mb-1">Password</label>
                    <input type="text" class="input-password w-full px-3 py-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-gray-100 placeholder-gray-500" v-model="form.password" />
                </div>
                <div>
                    <label class="block text-gray-300 text-sm font-medium mb-1">Confirm Password</label>
                    <input type="text" class="input-confirm-password w-full px-3 py-2 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-700 text-gray-100 placeholder-gray-500" v-model="form.confirmPassword" />
                </div>
            </div>
            <div class="mt-6 flex gap-3">
                <button v-if="form.step === 2" class="button-previous flex-1 px-4 py-2 bg-gray-600 text-gray-200 rounded-md hover:bg-gray-500 transition-colors font-medium" @click="form.previous()">Previous</button>
                <button v-if="form.step === 1" class="button-next flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-colors font-medium" @click="form.next()">Next</button>
                <button v-if="form.step === 2" class="button-confirm flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-500 transition-colors font-medium" @click="form.confirm()">Confirm</button>
            </div>
        </div>
    </div>
</template>

<style>
</style>
