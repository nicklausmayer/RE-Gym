# Webshell Dockerfile for RE-Gym
# build (from RE-Gym parent directory): docker build -t re-gym-webshell:latest RE-Gym/docker
# Credits to Dr. Mubarek Mohammed for the package installation and BPF setup commands. 
FROM ubuntu:24.04

ARG DEBIAN_FRONTEND=noninteractive
ENV TZ=UTC
ENV LANG=C.UTF-8

# Install RE tools for challenges
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential dos2unix\
    clang llvm lld binutils \
    python3 python3-pip python3-venv python3-pytest \
    linux-tools-common linux-tools-generic \
    libbpf-dev bpftrace strace gdb file xxd \
    less tree git ttyd \
    && rm -rf /var/lib/apt/lists/*

RUN BPFTOOL=$(find /usr/lib/linux-tools -name bpftool 2>/dev/null | head -1); \
    if [ -n "$BPFTOOL" ]; then ln -sf "$BPFTOOL" /usr/local/bin/bpftool; fi

COPY docker/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

RUN useradd -u 10600 rm-gym

WORKDIR /challenges

EXPOSE 7681

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]

CMD ["ttyd", "-i", "0.0.0.0", "-p", "7681", "-b", "/terminal", "-u", "10600", "-W", "bash"]