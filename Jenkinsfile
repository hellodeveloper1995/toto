pipeline{
    agent any
    tools {
        nodejs 'nodejs'

    }
    stages {
        stage('Package Install'){
            steps{
                dir('toto'){
                    sh 'npm install'
                }
            }
        }
        stage('Pre-test'){
            steps{
                dir('toto'){
                    sh 'npm run pretest'
                }
            }
        }
        stage('Test'){
            steps{
                dir('toto'){
                    sh 'npm test'
                }
            }
        }
        stage('Build'){
            steps{
                dir('toto'){
                    sh 'npm run build'
                }
            }
        }
        stage('Deplop'){
            steps{
                dir('toto'){
                    sh 'npm run dev'
                }
            }
        }
    }
}
