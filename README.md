# Mobile Shop (Next.js App Router)

Mobile Shop is a simple e-commerce style web application built using **Next.js (App Router)**.  
It displays a list of mobile phones with details and includes a basic login system using cookies.



# Project Description

Mobile Shop is a demo project that showcases a mobile store UI.  
Users can browse mobile phones, view detailed information, and log in using a mock authentication system.

# Setup & Installation

1. Clone the repository:

```bash
git clone <project-repo-link>

2. cd Mobile-Shop
3. npm install
4.npm run dev (or local use browser localhost:3000)

# Setup & Installation 
Route           Description
/	            Landing page 
/login	        Login page 
/items	        All mobiles list page
/items/[id]   	Mobile details page 


#⭐ Implemented Features
#1. Landing Page

A modern landing page with multiple sections such as Hero, Features, Top Mobiles, etc.
Includes navigation links to login and items pages.

#2. Mock Authentication

A simple login system using hardcoded email and password.
On successful login, a cookie is stored and the user is redirected to the items page.

#3. Items Page

Displays a list of mobiles from a JSON file.
Each mobile card shows image, name, price, rating, and a view details button.

#4. Mobile Details Page

Shows full information about a selected mobile including description, price, rating, and features.


 # Mock Login Credentials

Use this to login:

Email: my@mobile.com

Password: 123456