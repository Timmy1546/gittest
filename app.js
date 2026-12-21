console.log('DevOps Git Workflow');
 HEAD
console.log('Main Branch Direct Conflict Update');

console.log('Login Feature Branch Update');
 feature/login

 console.log ('Somthing is add')


// Feature Flag configuration
const ENABLE_EXPERIMENTAL_FEATURE = process.env.ENABLE_FEATURE === 'true';

console.log("=== Base Application Initialized ===");

if (ENABLE_EXPERIMENTAL_FEATURE) {
    console.log("[FEATURE ENABLED] New Payment Gateway v2 Action Executed!");
} else {
    console.log("[FEATURE DISABLED] Standard Stable Flow Executed.");
}
