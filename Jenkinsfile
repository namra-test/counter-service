pipeline {
    agent any
    stages {
        stage("Checkout") {
            steps {
                checkout scm
            }
        }

        stage("Create Venv") {
            steps {
                sh "python -m venv venv"
            }
        }

        stage('Install Dependencies') {
            steps {
                sh './vevn/Scripts/pip install -r requirements.txt'
                sh './vevn/Scripts/python -m pytest test'
            }
        }

        stage("Test") {
            steps {
                sh "python -m pytest tests"
            }
        }
    }
    post {
        success {
            echo "========pipeline executed successfully ========"
        }
        failure {
            echo "========pipeline execution failed========"
        }
        always {
            steps {
                sh "rm -r ./venv"
            }
        }
    }
}