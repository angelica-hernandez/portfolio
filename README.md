# Portfolio

My personal portfolio website. It has a home page, an about page, a blog, a contact form, and a page listing my GitHub projects. All of the content (blog posts, about page, site settings) is edited through a built-in admin panel, and contact form messages are saved there too.

Built with Next.js, React, Payload CMS, MongoDB, shadcn/ui and Tailwind CSS.

## How to run

### 1. Install the requirements

- [Node.js](https://nodejs.org) 22 or newer
- [pnpm](https://pnpm.io)
- MongoDB. On a Mac with Homebrew:

  ```sh
  brew tap mongodb/brew
  brew install mongodb-community
  brew services start mongodb-community
  ```

### 2. Set up the project

```sh
git clone https://github.com/angelica-hernandez/portfolio.git
cd portfolio
pnpm install
cp apps/web/.env.example apps/web/.env
```

Open `apps/web/.env` and set `PAYLOAD_SECRET` to any long random string.

### 3. Start the app

```sh
pnpm dev
```

- Website: http://localhost:3000
- Admin panel: http://localhost:3000/admin (create an admin account the first time you visit)

Press `Ctrl+C` to stop the app.
