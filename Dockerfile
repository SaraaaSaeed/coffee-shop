# Use Nginx Alpine as the base image
FROM nginx:alpine

# Copy all project files into Nginx web directory
COPY . /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"]