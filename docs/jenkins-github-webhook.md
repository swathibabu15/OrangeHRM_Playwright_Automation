# Jenkins + GitHub webhook setup

1. Install Jenkins plugins: Pipeline, Git, GitHub integration (if using GitHub push trigger), Credentials Binding, JUnit, HTML Publisher, Docker Pipeline.
2. Create a Pipeline job configured as **Pipeline script from SCM**.
3. Select Git, enter repository URL and credentials, choose branch `*/main`, and set Script Path to `Jenkinsfile`.
4. Add a Jenkins credential of type **Username with password** with ID `orangehrm-demo-credentials`. Use the OrangeHRM demo login values or your authorized test account.
5. In GitHub repository Settings > Webhooks, add `https://<jenkins-host>/github-webhook/`, content type `application/json`, and enable push events.
6. Configure the job's GitHub hook trigger if your Jenkins GitHub integration uses it.
7. Test with a push to the configured branch.

For multibranch pipelines, configure a Multibranch Pipeline job and enable branch-source webhook discovery instead of a single-branch Pipeline job.
