// 설치된 크롬으로 가족 계획의 브라우저 기능을 검증합니다.
const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({testDir:'./tests',workers:1,use:{baseURL:'http://127.0.0.1:8788',launchOptions:{executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'}},reporter:'list'});
