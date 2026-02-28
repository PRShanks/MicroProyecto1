Vagrant.configure("2") do |config|
  config.vm.box = "ubuntu/bionic64"

  # Instalacion global de Consul (Pregunta 1 y 2)
  config.vm.provision "shell", path: "scripts/install_consul.sh"

  # 1. Nodo Balanceador (HAProxy)
  config.vm.define "balancer" do |balancer|
    balancer.vm.hostname = "balancer"
    balancer.vm.network "private_network", ip: "192.168.100.10"
    balancer.vm.network "forwarded_port", guest: 8080, host: 8080 
    balancer.vm.network "forwarded_port", guest: 80, host: 8081
  end

  # 2. Nodo Aplicacion 1
  config.vm.define "app1" do |app1|
    app1.vm.hostname = "app1"
    app1.vm.network "private_network", ip: "192.168.100.11"
    app1.vm.provision "shell", path: "scripts/install_node.sh"
  end

  # 3. Nodo Aplicacion 2
  config.vm.define "app2" do |app2|
    app2.vm.hostname = "app2"
    app2.vm.network "private_network", ip: "192.168.100.12"
    app2.vm.provision "shell", path: "scripts/install_node.sh"
  end

  config.vm.provider "virtualbox" do |vb|
    vb.memory = "512"
    vb.cpus = 1
  end
end