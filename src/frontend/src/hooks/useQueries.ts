import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGreet(name: string) {
  const { actor, isFetching } = useActor();

  return useQuery<string>({
    queryKey: ['greet', name],
    queryFn: async () => {
      console.log('🔵 useGreet queryFn called with name:', name);
      console.log('🔵 Actor available in useGreet:', !!actor);
      
      if (!actor || !name) {
        console.log('⚠️ useGreet: Actor or name not available');
        return '';
      }
      
      try {
        const result = await actor.greet(name);
        console.log('✅ useGreet result:', result);
        return result;
      } catch (error) {
        console.error('❌ useGreet error:', error);
        throw error;
      }
    },
    enabled: !!actor && !isFetching && !!name,
    retry: 2,
    retryDelay: 1000,
  });
}
