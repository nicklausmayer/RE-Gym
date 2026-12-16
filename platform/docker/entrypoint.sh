#!/usr/bin/env bash
# Mount the pseudo-filesystems eBPF tooling expects. Safe to run repeatedly.
set -u
mount -t bpf     bpf     /sys/fs/bpf       2>/dev/null || true
mount -t tracefs tracefs /sys/kernel/tracing 2>/dev/null || true
mount -t debugfs debugfs /sys/kernel/debug 2>/dev/null || true
exec "$@"
