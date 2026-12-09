pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        skipStagesAfterUnstable()
    }

    environment {
        CI = 'true'
        PLAYWRIGHT_JUNIT_OUTPUT_DIR = 'test-results'
        PLAYWRIGHT_JUNIT_OUTPUT_NAME = 'junit.xml'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/mona27-QA/Typescript-APIAutomation.git'
            }
        }

        stage('Install dependencies') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npm ci'
                    } else {
                        bat 'npm.cmd ci'
                    }
                }
            }
        }

        stage('Install Playwright browser') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npx playwright install --with-deps chromium'
                    } else {
                        bat 'npx.cmd playwright install chromium'
                    }
                }
            }
        }

        stage('Run API tests') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npx playwright test --project=chromium --reporter=junit,html'
                    } else {
                        bat 'npx.cmd playwright test --project=chromium --reporter=junit,html'
                    }
                }
            }
        }
    }

    post {
        always {
            publishHTML(target: [
            reportName: 'Playwright HTML Report',
            reportDir: 'playwright-report',
            reportFiles: 'index.html',
            keepAll: true,
            alwaysLinkToLastBuild: true,
            allowMissing: true
        ])
        archiveArtifacts(
            artifacts: 'test-results/**/*, playwright-report/**/*',
            allowEmptyArchive: true
        )
            script {
                if (fileExists('playwright-report')) {
                    archiveArtifacts artifacts: 'playwright-report/**',
                                     allowEmptyArchive: true
                }
                if (fileExists('test-results')) {
                    archiveArtifacts artifacts: 'test-results/**',
                                     allowEmptyArchive: true
                }
            }
            junit testResults: 'test-results/junit.xml',
                  allowEmptyResults: true
        }
        success {
            echo 'Playwright API tests passed.'
        }
        failure {
            echo 'Playwright API tests failed. Check the archived report and test artifacts.'
        }
        
    }
}
