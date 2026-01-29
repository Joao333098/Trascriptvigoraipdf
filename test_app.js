
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'] 
  });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    console.log('Navigating to home page...');
    await page.goto('http://localhost:4000');
    
    // Check if redirected to login
    if (page.url().includes('/login')) {
      console.log('Redirected to login page. Attempting login...');
      
      // Fill login form (assuming standard IDs based on typical structures, verifying via selector availability)
      // I'll check for password field
      const passwordInput = await page.$('input[type="password"]');
      if (passwordInput) {
        console.log('Found password input. Entering password...');
        await passwordInput.fill('vovo666123'); // From server.js check
        await page.click('button[type="submit"]'); // Assuming submit button
        
        // Wait for navigation
        await page.waitForLoadState('networkidle');
        console.log('Login submitted. Current URL:', page.url());
      } else {
        console.log('Could not find password input on login page.');
      }
    }

    // Verify Main Dashboard
    console.log('Verifying dashboard elements...');
    const title = await page.title();
    console.log('Page Title:', title);

    // Check for key elements
    const chatInput = await page.$('#chatInput');
    const micBtn = await page.$('#micBtn');
    const agentStatus = await page.$('#agentStatusLog'); // Hidden initially but ID check

    if (chatInput) console.log('SUCCESS: Chat Input found.');
    else console.error('FAIL: Chat Input not found.');

    if (micBtn) console.log('SUCCESS: Mic Button found.');
    else console.error('FAIL: Mic Button not found.');

    // Screenshot for evidence
    await page.screenshot({ path: 'test_result.png' });
    console.log('Screenshot saved to test_result.png');

  } catch (error) {
    console.error('Test failed:', error);
  } finally {
    await browser.close();
  }
})();
