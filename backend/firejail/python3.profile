include /etc/firejail/disable-common.inc
include /etc/firejail/disable-programs.inc

private
private-tmp
private-etc passwd,group,hostname,localtime,resolv.conf
private-dev

read-only /

noblacklist /usr/bin/python3*
noblacklist /usr/lib/python3*
noblacklist /usr/local/lib/python3*

blacklist /etc/passwd
blacklist /etc/shadow
blacklist /root
blacklist /proc/sysrq-trigger
blacklist /sys/firmware

net none

rlimit-as 536870912
rlimit-cpu 30
rlimit-nproc 20
rlimit-nofile 256
rlimit-fsize 10485760

caps.drop all
noroot
nonewprivs
seccomp
nosound
no3d
nodvd
notv
novideo