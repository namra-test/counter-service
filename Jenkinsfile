pipeline {
    agent {
        docker {
            image 'node:22-alpine'
        }
    }
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Prepare Environment') {
            steps {
                sh 'cp .env.example .env'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh '''
                export npm_config_cache=$WORKSPACE/.npm
                npm install
                '''
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm run test'
            }
        }
    }
    post {
        success {
            echo '======== Tests Passed ========'
        }
        failure {
            echo '======== Tests Failed ========'
        }
        always {
            echo '======== Container will be removed automatically by Jenkins ========'
        }
    }
}