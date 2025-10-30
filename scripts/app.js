// app.js

// 1. Configure Amplify with your Cognito User Pool details
Amplify.configure({
    Auth: {
        region: 'us-east-1', // e.g., 'us-east-1'
        userPoolId: 'us-east-1_aBD2uRDvE',
        userPoolWebClientId: '7mgl8pdg8m9v3vhouej94clh2d',
        oauth: {
            domain: 'https://my-app-auth-vrtrwk.auth.us-east-1.amazoncognito.com',
            scope: ['email', 'openid', 'profile'],
            redirectSignIn: 'http://localhost:5000', // Your Callback URL
            redirectSignOut: 'http://localhost:5000', // Your Sign-out URL
            responseType: 'code'
        }
    }
});

// 2. Example: Call the login function when a button is clicked
document.getElementById('loginButton').addEventListener('click', () => {
    // This function redirects the user to the Cognito Hosted UI
    Amplify.Auth.federatedSignIn();
});