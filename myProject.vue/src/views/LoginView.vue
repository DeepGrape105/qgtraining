&lt;template&gt;
  &lt;div class=&quot;login-container&quot;&gt;
    &lt;div class=&quot;login-card&quot;&gt;
      &lt;h2 class=&quot;login-title&quot;&gt;登录&lt;/h2&gt;
      &lt;form @submit.prevent=&quot;handleLogin&quot; class=&quot;login-form&quot;&gt;
        &lt;div class=&quot;form-group&quot;&gt;
          &lt;label for=&quot;username&quot; class=&quot;form-label&quot;&gt;用户名&lt;/label&gt;
          &lt;input 
            id=&quot;username&quot; 
            v-model=&quot;username&quot; 
            type=&quot;text&quot; 
            class=&quot;form-input&quot; 
            placeholder=&quot;请输入用户名&quot;
            required
          /&gt;
        &lt;/div&gt;
        
        &lt;div class=&quot;form-group&quot;&gt;
          &lt;label for=&quot;password&quot; class=&quot;form-label&quot;&gt;密码&lt;/label&gt;
          &lt;input 
            id=&quot;password&quot; 
            v-model=&quot;password&quot; 
            type=&quot;password&quot; 
            class=&quot;form-input&quot; 
            placeholder=&quot;请输入密码&quot;
            required
          /&gt;
        &lt;/div&gt;
        
        &lt;button type=&quot;submit&quot; class=&quot;login-button&quot;&gt;登录&lt;/button&gt;
      &lt;/form&gt;
    &lt;/div&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang=&quot;ts&quot;&gt;
import { ref } from 'vue';

const username = ref('');
const password = ref('');

const handleLogin = () =&gt; {
  // 静态页面，仅做表单验证和模拟提交
  console.log('登录尝试:', { username: username.value, password: password.value });
  // 实际项目中这里会调用 API，但本任务要求无外部依赖
};
&lt;/script&gt;

&lt;style scoped&gt;
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  padding: 20px;
}

.login-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
  width: 100%;
  max-width: 400px;
  padding: 40px;
  box-sizing: border-box;
}

.login-title {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
  font-size: 24px;
  font-weight: 600;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  margin-bottom: 8px;
  color: #555;
  font-size: 14px;
  font-weight: 500;
}

.form-input {
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.form-input:focus {
  outline: none;
  border-color: #4a90e2;
}

.login-button {
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 14px 20px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.login-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 15px rgba(106, 17, 203, 0.3);
}

.login-button:active {
  transform: translateY(0);
}
&lt;/style&gt;