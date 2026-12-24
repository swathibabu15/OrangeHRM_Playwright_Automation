
pipeline {
    agent any

    // Check GitHub for changes every 5 minutes
   /* triggers {
        pollSCM('H/5 * * * *')
    }*/

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Browsers') {
            steps {
                bat 'npx playwright install chromium'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'orangehrm-demo-credentials',
                        usernameVariable: 'TEST_USERNAME',
                        passwordVariable: 'TEST_PASSWORD'
                    )
                ]) {
                    bat '''
                        if not exist test-results mkdir test-results
                        npx playwright test --project=chromium
                    '''
                }
            }
        }
    }

    post {
        always {
            junit(
                testResults: 'test-results/junit-results.xml',
                allowEmptyResults: true
            )

            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])

            archiveArtifacts(
                artifacts: 'playwright-report/**,test-results/**',
                allowEmptyArchive: true
            )
        }
    }
}
