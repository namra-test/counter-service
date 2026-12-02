pipeline {
    agent any
    stages {
        stage("Checkout") {
            steps {
                checkout scm
            }
        }

        stage("Prepairing ENV") {
            steps {
                sh "cp .env.example .env"
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'pmpn install'
            }
        }

        stage("Run Tests") {
            steps {
                sh "pmpn run test"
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
                sh "rm -r ./node_modules"
            }
        }
    }
}