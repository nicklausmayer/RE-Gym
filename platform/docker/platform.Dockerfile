# Dockerfile for RE-Gym frontend and backend
# build (from RE-Gym parent directory): docker build -t re-gym:latest RE-Gym/docker
# Use official Nginx base image
FROM nginx:alpine

RUN addgroup -S re-gym && adduser -S re-gym -G re-gym -s /sbin/nologin

# Install dependencies to alpine
RUN apk add --no-cache \
    python3 \
    py3-pip \
    python3-dev \
    linux-headers \
    build-base \
    musl-dev \
    pcre-dev

# Copy frontend files to nginx directory
COPY frontend/ /usr/share/nginx/html/

# Create working directory for backend
# Copy and install backend requirements
WORKDIR /opt/re-gym/backend
COPY ../backend/requirements.txt .

RUN pip3 install --no-cache-dir --break-system-packages \
    -r requirements.txt

RUN pip3 install --no-cache-dir --break-system-packages uwsgi

# Copy backend files to backend directory
COPY backend/ .

# Copy nginx configuration file and set to default for first run
COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf


#RUN python3 app.py &

EXPOSE 80

# Start the frontent and backend of the platform
CMD ["sh", "-c", "exec nginx -g 'daemon off;' & uwsgi --http 127.0.0.1:5000 --uid 100 --master --processes 4 --module re-gym:app"]