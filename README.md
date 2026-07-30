# 📦 Artifacts & Caching in GitHub Actions

## Introduction

When building a project with GitHub Actions, every workflow runs on a **fresh virtual machine**. After the workflow finishes, that machine is deleted. Because of this, any generated files or installed dependencies are lost unless they are saved.

GitHub Actions provides two important features to solve this problem:

* **Artifacts** – Save files generated during a workflow.
* **Caching** – Save dependencies or reusable files to speed up future workflow runs.

Although they may seem similar, they serve different purposes.

---

# 📦 What are Artifacts?

Artifacts are files or folders that are created during a workflow and uploaded to GitHub after the job completes.

These files can be downloaded later from the **Actions** tab of your GitHub repository.

### Common Uses

* Build output
* Test reports
* Coverage reports
* Log files
* Screenshots
* Compiled applications
* Generated documentation

### Example

If your project builds a website into an `out/` folder:

```text
npm run build
```

The folder structure becomes:

```text
out/
 ├── index.html
 ├── assets/
 └── images/
```

Instead of losing these files when the runner is deleted, GitHub uploads them as an **Artifact**.

---

## Upload Artifact Example

```yaml
- name: Upload Build Files
  uses: actions/upload-artifact@v4

  with:
    name: nextjs-build
    path: out/
```

### Explanation

```yaml
name:
```

The display name of the artifact.

Example:

```yaml
name: nextjs-build
```

---

```yaml
path:
```

The folder or file to upload.

Example:

```yaml
path: out/
```

---

## Downloading Artifacts

After the workflow completes:

1. Open your GitHub repository.
2. Click **Actions**.
3. Select a workflow run.
4. Scroll to **Artifacts**.
5. Download the ZIP file.

---

## Advantages of Artifacts

* Preserve generated files
* Share files between jobs
* Debug workflow failures
* Store build outputs
* Save reports and logs
* Easy to download from GitHub

---

## Disadvantages of Artifacts

* Do not speed up workflow execution
* Temporary storage only
* Limited retention period
* Not designed for dependencies

---

# ⚡ What is Caching?

Caching stores files that are expensive to recreate, such as downloaded packages or dependencies.

Instead of downloading everything again during every workflow run, GitHub restores the cached files.

This makes workflows significantly faster.

---

## Example Without Cache

Workflow Run #1

```text
npm install
↓
Downloads 1000 packages
↓
3 minutes
```

Workflow Run #2

```text
npm install
↓
Downloads everything again
↓
3 minutes
```

Every run downloads all packages again.

---

## Example With Cache

Workflow Run #1

```text
npm install
↓
Packages downloaded
↓
Cache saved
```

Workflow Run #2

```text
Cache restored
↓
Only missing packages installed
↓
30 seconds
```

The workflow becomes much faster.

---

## Cache Example

```yaml
- name: Cache npm packages
  uses: actions/cache@v4

  with:
    path: ~/.npm

    key: ${{ runner.os }}-npm-${{ hashFiles('package-lock.json') }}

    restore-keys: |
      ${{ runner.os }}-npm-
```

---

## Explanation

### path

Specifies what should be cached.

```yaml
path: ~/.npm
```

This saves the local npm package cache.

---

### key

A unique identifier for the cache.

```yaml
key: ${{ runner.os }}-npm-${{ hashFiles('package-lock.json') }}
```

The cache changes whenever `package-lock.json` changes.

---

### restore-keys

If an exact cache key isn't found, GitHub searches for the closest matching cache.

```yaml
restore-keys:
  ubuntu-npm-
```

This improves the chance of reusing an existing cache.

---

# Cache Workflow

```text
Start Workflow
       │
       ▼
Search Cache
       │
 ┌─────┴─────┐
 │           │
Found     Not Found
 │           │
 ▼           ▼
Restore    Install Packages
Cache           │
 │              ▼
 ▼         Save Cache
Continue
Workflow
```

---

# Artifact Workflow

```text
Start Workflow
      │
      ▼
Build Project
      │
      ▼
Generate Files
      │
      ▼
Upload Artifact
      │
      ▼
Workflow Ends
      │
      ▼
Download Later
```

---

# Artifact vs Cache

| Feature             | Artifact              | Cache                       |
| ------------------- | --------------------- | --------------------------- |
| Purpose             | Store workflow output | Speed up workflow           |
| Lifetime            | Temporary             | Reused across workflow runs |
| Downloadable        | ✅ Yes                 | ❌ No                        |
| Speeds up workflow  | ❌ No                  | ✅ Yes                       |
| Stores build output | ✅ Yes                 | ❌ No                        |
| Stores dependencies | ❌ No                  | ✅ Yes                       |
| Used for debugging  | ✅ Yes                 | ❌ No                        |

---

# Real-World Example (Next.js)

```yaml
steps:

- uses: actions/checkout@v4

- uses: actions/setup-node@v4
  with:
    node-version: 22

- uses: actions/cache@v4
  with:
    path: ~/.npm
    key: ${{ runner.os }}-${{ hashFiles('package-lock.json') }}

- run: npm install

- run: npm run build

- uses: actions/upload-artifact@v4
  with:
    name: nextjs-build
    path: out/
```

### What Happens?

1. Checkout downloads the repository.
2. Node.js is installed.
3. npm cache is restored if available.
4. Dependencies are installed.
5. The Next.js project is built.
6. The generated `out/` folder is uploaded as an artifact.
7. The workflow finishes.
8. You can download the build files from the **Actions** tab.

---

# Best Practices

* Use **Cache** for dependencies (`npm`, `pnpm`, `yarn`, `Gradle`, `Maven`, etc.).
* Use **Artifacts** for generated files such as builds, reports, screenshots, and logs.
* Keep cache keys specific enough to avoid stale dependencies.
* Upload only the files you actually need as artifacts.
* Periodically review artifact retention settings to avoid unnecessary storage usage.

---

# Summary

**Artifacts** and **Caching** solve different problems in GitHub Actions:

* **Artifacts** save workflow outputs so they can be downloaded or used later.
* **Caching** stores reusable dependencies to reduce installation time and speed up future workflow runs.

Using both together creates workflows that are **faster, more efficient, and easier to debug**, making them essential features for modern CI/CD pipelines.
