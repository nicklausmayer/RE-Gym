# Reverse Engineering Gym
A containerized platform to explore reverse engineering. Developed for my CISS 423 Winter 2026 Final Project.
Flags will be in the format flag{re_gym_is_here_123456}  

## Setup
To set up the lab:  
Install Docker Engine  
- Windows: https://docs.docker.com/desktop/setup/install/windows-install/
- Mac: https://docs.docker.com/desktop/setup/install/mac-install/
- Linux: https://docs.docker.com/engine/install
  
Run the following command to build and start the environment (on any platform from the /project directory):  
    `docker compose -f ./compose.yaml up -d --build`  
  
Access the platform on your local machine at:  
    http://localhost  
  
Run the following command to shut down the container (should run after you're done using the platform for the day):  
    `docker compose -f .compose.yaml down`  
  
## Languages Used
- Python
- Javascript
  
## Technologies Used
- Docker
- Flask RESTful API
  
# TODO (in no particular order)
- Implement SQL Database for backend to manage challenges and library
- Have ttyd run as re-gym user
- Develop more challenges for platform
- Develop library front-end and API calls


Questions or want to contribute? Contact me at [email](mailto:nicklaus.j.mayer@gmail.com)
