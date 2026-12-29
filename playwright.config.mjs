import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./tests/browser',timeout:60000,workers:1,use:{baseURL:'http://127.0.0.1:5180',viewport:{width:390,height:844},launchOptions:{channel:'chrome'},trace:'retain-on-failure'},reporter:'list'});
