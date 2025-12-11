<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ArjoshTech - Login</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
    <style>
        body {
            background: #0a0f1c;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
    </style>
</head>
<body class="min-h-screen flex items-center justify-center px-4">
    
    <!-- Background Effect -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
        <div class="absolute top-20 left-20 w-72 h-72 bg-[#00ff99] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div class="absolute bottom-20 right-20 w-72 h-72 bg-[#00ffff] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
    </div>

    <!-- Login Container -->
    <div class="w-full max-w-md relative z-10">
        
        <!-- Logo -->
        <div class="text-center mb-8">
            <h1 class="text-5xl font-bold mb-2">
                <span class="text-white">Arjosh</span><span class="text-[#00ffff]">Tech</span>
            </h1>
            <div class="w-24 h-1 bg-gradient-to-r from-[#00ffff] to-[#00ff99] mx-auto"></div>
        </div>

        <!-- Login Card -->
        <div class="bg-[#1a1a2e] border-2 border-[#00ff99] rounded-3xl p-8 shadow-2xl">
            <h2 class="text-3xl font-bold text-white text-center mb-6">Welcome Back</h2>
            
            <form id="loginForm" class="space-y-6">
                <input type="hidden" name="action" value="login">

                <!-- Username -->
                <div>
                    <label for="username" class="block text-[#00ffff] font-semibold mb-2">Username</label>
                    <input 
                        type="text"
                        name="username" 
                        id="username"
                        placeholder="Enter your username"
                        class="w-full px-4 py-3 bg-[#0a0f1c] text-white border-2 border-[#00ff99] rounded-lg focus:outline-none focus:border-[#00ffff] transition-colors"
                        required
                    />
                </div>

                <!-- Password -->
                <div>
                    <label for="password" class="block text-[#00ffff] font-semibold mb-2">Password</label>
                    <input 
                        type="password"
                        name="password" 
                        id="password"
                        placeholder="Enter your password"
                        class="w-full px-4 py-3 bg-[#0a0f1c] text-white border-2 border-[#00ff99] rounded-lg focus:outline-none focus:border-[#00ffff] transition-colors"
                        required
                    />
                </div>

                <!-- Login Button -->
                <button 
                    type="submit"
                    class="w-full bg-[#00ffff] hover:bg-[#00ff99] text-[#0a0f1c] font-bold text-xl py-4 rounded-full transition-all duration-300 transform hover:scale-105"
                >
                    Login
                </button>
            </form>
        </div>

        <!-- Footer Text -->
        <p class="text-center text-gray-400 mt-6">
            © 2025 ArjoshTech. All rights reserved.
        </p>
    </div>

    <script>
        const loginForm = document.getElementById('loginForm');

        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            await loginUser();
        });

        async function loginUser() {
            const formData = new FormData(loginForm);
            
            try {
                const response = await fetch('../api/api.php', {
                    method: 'POST',
                    body: formData
                });
                
                const result = await response.json();

                if (result.status === 'success') {
                    await Swal.fire({
                        icon: 'success',
                        title: 'Login Successful',
                        text: result.message,
                        confirmButtonColor: '#00ff99',
                        background: '#1a1a2e',
                        color: '#fff'
                    });
                    window.location.href = '../index.php';
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Login Failed',
                        text: result.message,
                        confirmButtonColor: '#00ff99',
                        background: '#1a1a2e',
                        color: '#fff'
                    });
                }
            } catch (error) {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'An error occurred. Please try again.',
                    confirmButtonColor: '#00ff99',
                    background: '#1a1a2e',
                    color: '#fff'
                });
            }
        }
    </script>
</body>
</html>