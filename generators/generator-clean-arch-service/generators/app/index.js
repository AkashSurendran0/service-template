'use strict';
const Generator = require('yeoman-generator');
const chalk = require('chalk');
const yosay = require('yosay');
const { execSync } = require('child_process');

module.exports = class extends Generator {
  async prompting() {
    this.log(
      yosay(`Welcome to the ${chalk.green('clean-arch-service')} generator!`)
    );

    this.answers = await this.prompt([
      {
        type: 'input',
        name: 'serviceName',
        message: 'Service name:',
        default: 'my-clean-service'
      }
    ]);
  }

  writing() {
    // Copy entire template folder
    this.fs.copy(
      this.templatePath('**/*'),
      this.destinationPath(this.answers.serviceName),
      { globOptions: { dot: true } }
    );

  }

  install() {
    const projectPath = this.destinationPath(this.answers.serviceName);
    this.log(chalk.blue(`\nInstalling dependencies inside ${projectPath} ...\n`));

    try {
      // Initialize npm
      execSync('npm init -y', { cwd: projectPath, stdio: 'inherit' });

      // Install runtime dependencies
      execSync(
        'npm install express dotenv inversify',
        { cwd: projectPath, stdio: 'inherit' }
      );

      // Install dev dependencies
      execSync(
        'npm install -D typescript ts-node nodemon @types/express @types/node',
        { cwd: projectPath, stdio: 'inherit' }
      );

      // Initialize TypeScript
      execSync('npx tsc --init', { cwd: projectPath, stdio: 'inherit' });

      this.log(chalk.green('\nDependencies installed successfully!'));
    } catch (error) {
      this.log(chalk.red('Error installing dependencies:'), error);
    }
  }

  end() {
    this.log(chalk.green('\n✔ Your clean architecture service is ready!\n'));
  }
};
