module.exports = {
  apps: [{
    name: 'pipelines',
    script: 'dist/index.js',
    cwd: '/opt/pipelines',
    env_file: '.env',
    restart_delay: 3000
  }]
}