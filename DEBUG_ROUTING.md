# Debugging Routing Issues

## Problem
Can access `http://localhost:4200/` but NOT:
- `http://localhost:4200/student-dashboard`
- `http://localhost:4200/calendar`
- `http://localhost:4200/earnings`
- `http://localhost:4200/settings`

## Steps to Debug

### 1. Check Browser Console (MOST IMPORTANT)

1. Open your browser to `http://localhost:4200/`
2. Press `F12` to open Developer Tools
3. Click on the **Console** tab
4. Try to navigate to `http://localhost:4200/student-dashboard`
5. **Look for any RED error messages**

Common errors you might see:
- `Error: Cannot find module...` → Component file missing
- `NullInjectorError` → Service not provided
- `Template parse errors` → HTML template issue
- `Component ... is not standalone` → Missing standalone: true

**Please copy any RED error messages you see!**

---

### 2. Check Network Tab

1. In Developer Tools, click **Network** tab
2. Navigate to `http://localhost:4200/student-dashboard`
3. Look for:
   - Any 404 errors (red)
   - Failed chunk loads
   - Missing .js files

---

### 3. Check Terminal Output

Look at your terminal where `ng serve` is running.

**Look for:**
- ✓ Browser application bundle generation complete
- Compiled successfully
- ANY red ERROR messages
- ANY warnings about missing components

---

### 4. Try Direct Navigation

Instead of typing in the address bar, try:

1. Go to `http://localhost:4200/`
2. Open Console (`F12`)
3. Type this and press Enter:
   ```javascript
   window.location.href = '/student-dashboard'
   ```
4. Check if it loads OR if you see errors

---

### 5. Check if Components Are Registered

Open Console on `http://localhost:4200/` and type:

```javascript
// This should show the route configuration
console.log(window['ng'].getAllAngularRootElements()[0]['_ngElementStrategy']['componentRef']['instance'])
```

---

### 6. Verify Build Has No Errors

Stop the server (`Ctrl+C`) and run:

```bash
cd C:\Users\Mariem\Skill-Bridge-Prototype-main\Skill-Bridge-Prototype-main
ng build --configuration development
```

Look for:
- ✗ Any errors about missing components
- Warnings about unused imports
- Build SUCCESS or FAILED

---

## Quick Fixes to Try

### Fix 1: Clear Cache and Restart

```bash
# Stop server (Ctrl+C)
# Then run:
cd C:\Users\Mariem\Skill-Bridge-Prototype-main\Skill-Bridge-Prototype-main
rm -rf .angular
rm -rf dist
ng serve
```

### Fix 2: Check if StudentDashboardComponent is exported

The file `student-dashboard.component.ts` should have:
```typescript
export class StudentDashboardComponent { ... }
```

NOT just:
```typescript
class StudentDashboardComponent { ... }
```

### Fix 3: Verify imports in app.routes.ts

Make sure this line exists:
```typescript
import { StudentDashboardComponent } from './pages/student/student-dashboard/student-dashboard.component';
```

---

## Common Solutions

### Solution A: If you see "Cannot match any routes"

The routes are probably fine, but Angular router isn't initialized.

Check `src/app/app.ts` has:
```typescript
<router-outlet />
```

### Solution B: If page loads blank (no error)

The component might be loading but the CSS is hiding it.

Try adding to `student-dashboard.component.css`:
```css
:host {
  display: block;
  min-height: 100vh;
  background: red; /* Temporary - to see if it loads */
}
```

### Solution C: If you see a flash then blank page

This means the component loads but crashes. Check browser console for errors.

---

## What to Report

Please provide:

1. **Browser Console Errors** (copy the red text)
2. **Terminal output** when you try to access `/student-dashboard`
3. **Network tab** - any 404s or failed loads?
4. **Does** `http://localhost:4200/register` **or** `http://localhost:4200/login` **work?**
   - If YES: Student routes specifically broken
   - If NO: All routes except home broken

---

## Emergency Workaround

If nothing works, we can test with a simple component:

1. Create `src/app/test.component.ts`:
```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-test',
  standalone: true,
  template: '<h1>TEST WORKS!</h1>'
})
export class TestComponent {}
```

2. Add to `app.routes.ts`:
```typescript
import { TestComponent } from './test.component';

// In routes array:
{ path: 'test', component: TestComponent },
```

3. Try `http://localhost:4200/test`

If THIS works, then the issue is specific to student components.
If this DOESN'T work, then routing itself is broken.

---

## Next Steps

After checking all the above, let me know:
- What errors you see in console
- What happens in Network tab
- Whether `/register` or `/login` work
- If the test component works

Then I can provide a specific fix!
