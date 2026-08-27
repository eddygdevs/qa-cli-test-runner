// 1. MOCK TEST SUITE DATA
const rawTestSuite = [
  { id: "AUTH-01", name: "OAuth Google Login", type: "Smoke", duration: 1.2, status: "passed" },
  { id: "AUTH-02", name: "JWT Token Refresh", type: "Security", duration: 0.9, status: "passed" },
  { id: "PAY-01",  name: "Stripe 3D Secure Checkout", type: "E2E", duration: 4.8, status: "failed" },
  { id: "PAY-02",  name: "PayPal One-Click Payment", type: "E2E", duration: 3.1, status: "passed" },
  { id: "DASH-01", name: "Export Analytics PDF", type: "Performance", duration: 6.2, status: "failed" },
  { id: "USER-01", name: "Update Profile Avatar", type: "Functional", duration: 1.5, status: "passed" }
];

// Helper to simulate delay
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function executePipeline() {
    console.log(`[CI/CD PIPELINE] Starting test suite execution (${rawTestSuite.length} tests loaded)...`);
    await delay(1000);
    const failedTests = rawTestSuite.filter(test => test.status === "failed");
    const passedTests = rawTestSuite.filter(test => test.status === "passed");
    const slowTest = rawTestSuite.find(test => test.duration > 5);
    const passRate = (passedTests.length / rawTestSuite.length) * 100;
    console.log(
        `========================================
        PIPELINE EXECUTION SUMMARY
        ========================================
        Total Executed : ${rawTestSuite.length}
        Passed Tests   : ${passedTests.length}
        Failed Tests   : ${failedTests.length}
        Pass Rate      : ${passRate.toFixed(2)}%
        Slowest Test   : ${slowTest.id} (${slowTest.duration} s)
        ========================================`
    )
    if (passRate >= 80 && failedTests.length === 0){
        console.log(">> DEPLOYMENT STATUS: APPROVED FOR PRODUCTION")

    } else {
    console.log(">> DEPLOYMENT STATUS: REJECTED (Quality gate failed)\n");
    
    // Lista formateada dinámicamente
    console.log("   --- FAILED TEST DETAILS ---");
    const failureReport = failedTests
      .map(t => `   ❌ [${t.id}] ${t.name} (Duration: ${t.duration}s)`)
      .join("\n");
      
    console.log(failureReport);
  };
};

executePipeline();