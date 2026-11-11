
const cron = require('node-cron');
const { Op } = require('sequelize');
const Job = require('../modules/jobs/job.model');

const startJobExpirationCron = () => {
  cron.schedule('* * * * *', async () => {
    try {
      const [updatedCount] = await Job.update(
        { status: 'expired' },
        {
          where: {
            deadline: {
              [Op.lte]: new Date()
            },
            status: {
              [Op.in]: ['open', 'in_progress']
            }
          }
        }
      );

      if (updatedCount > 0) {
        console.log(`${updatedCount} job(s) expired automatically`);
      }

    } catch (error) {
      console.error('Job expiration cron error:', error.message);
    }
  });

  console.log('Job expiration cron started');
};

module.exports = startJobExpirationCron;