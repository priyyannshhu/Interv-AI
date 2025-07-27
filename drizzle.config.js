/** @type { import("drizzle-kit").Config } */
export default {
    schema: "./utils/schema.js",
    dialect: 'postgresql',
    dbCredentials: {
      url: 'postgresql://neondb_owner:npg_1YnoKd6vOTAX@ep-ancient-lab-a1ffhh0i-pooler.ap-southeast-1.aws.neon.tech/Interv-AI?sslmode=require&channel_binding=require',
    }
  };