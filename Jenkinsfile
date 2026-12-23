
pipeline {
    agent any

    options {
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '20'))
        timeout(time: 30, unit: 'MINUTES')
    }

    parameters {
        choice(name: 'TEST_SUITE',
            choices: ['all', 'smoke', 'login', 'modules'],
            description: 'Select test suite')

        choice(name: 'BROWSER',
            choices: ['chromium', 'firefox', 'webkit'],
            description: 'Browser project')
    }

    environment {
        CI = 'true'
        BASE_URL = 'https://opensource-demo.orangehrmlive.com'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install dependencies') {
            steps {
                bat 'node --version'
                bat 'npm --version'
                bat 'npm install'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Run Playwright tests') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'orangehrm-demo-credentials',
                        usernameVariable: 'TEST_USERNAME',
                        passwordVariable: 'TEST_PASSWORD'
                    )
                ]) {
                    script {
                        def suiteCommand = 'npx playwright test'

                        if (params.TEST_SUITE == 'smoke') {
                            suiteCommand += ' --grep @smoke'
                        } else if (params.TEST_SUITE == 'login') {
                            suiteCommand += ' tests/login.spec.js'
                        } else if (params.TEST_SUITE == 'modules') {
                            suiteCommand += ' tests/modules.spec.js'
                        }

                        bat "node scripts/prepare.js && ${suiteCommand} --project=${params.BROWSER}"
                    }
                }
            }
        }
    }

    post {
        always {
            junit testResults: 'test-results/junit-results.xml',
                allowEmptyResults: true

            archiveArtifacts artifacts: 'playwright-report/**,test-results/**',
                allowEmptyArchive: true
        }

        success {
            echo 'OrangeHRM Playwright tests passed.'
        }

        failure {
            echo 'OrangeHRM Playwright tests failed. Review the reports and traces.'
        }
    }
}
