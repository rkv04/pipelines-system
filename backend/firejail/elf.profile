include /etc/firejail/disable-common.inc
include /etc/firejail/disable-programs.inc

read-only /

private
private-tmp
private-etc passwd,group,hostname,localtime,resolv.conf
private-dev

noblacklist /lib
noblacklist /lib64
noblacklist /usr/lib

blacklist /root
blacklist /proc/sysrq-trigger
blacklist /sys/firmware

net none

rlimit-as 536870912
rlimit-cpu 30
rlimit-nproc 0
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