export function createProgressApi(client) {
  return {
    async read(userId) {
      const { data, error } = await client.from('learner_completions')
        .select('course,milestone').eq('user_id', userId);
      if (error) throw error;
      return data;
    },

    async save(userId, rows) {
      // Each completion is an append-only row, so devices can add progress concurrently.
      const { error } = await client.from('learner_completions')
        .upsert(rows.map((row) => ({ ...row, user_id: userId })), {
          onConflict: 'user_id,course,milestone',
          ignoreDuplicates: true,
        });
      if (error) throw error;
    },
  };
}
