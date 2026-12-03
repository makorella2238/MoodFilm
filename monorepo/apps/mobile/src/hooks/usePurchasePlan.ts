import { useQueryClient } from '@tanstack/react-query'
import { ErrorCode, useIAP } from 'expo-iap'
import { router } from 'expo-router'
import { useEffect } from 'react'
import { Alert } from 'react-native'

import {
  VerifyPurchaseDtoProvider,
  getMySubscriptionQueryKey,
  useVerifyPurchase
} from '@app/api'

import {
  PLAN_PRODUCT_IDS,
  PRODUCT_IDS
} from '@/components/screens/plans/plans.data'

import { useAuth } from './useAuth'

export function usePurchasePlan() {
  const queryClient = useQueryClient()
  const { isAuthorized } = useAuth()
  const { mutateAsync: verifyPurchase } = useVerifyPurchase()

  const { connected, fetchProducts, requestPurchase, finishTransaction } =
    useIAP({
      onPurchaseSuccess: async purchase => {
        try {
          await verifyPurchase({
            data: {
              provider: VerifyPurchaseDtoProvider.APPLE,
              token: purchase.id
            }
          })
          await finishTransaction({ purchase, isConsumable: false })
          await queryClient.invalidateQueries({
            queryKey: getMySubscriptionQueryKey()
          })
          router.back()
        } catch {
          Alert.alert('Payment failed', 'Could not confirm the purchase')
        }
      },
      onPurchaseError: error => {
        if (error.code === ErrorCode.UserCancelled) return

        Alert.alert('Payment failed', error.message)
      }
    })

  useEffect(() => {
    if (connected) fetchProducts({ skus: PRODUCT_IDS, type: 'subs' })
  }, [connected, fetchProducts])

  return (planId: string) => {
    if (!isAuthorized) {
      router.push({ pathname: '/login', params: { redirect: '/plans' } })
      return
    }

    requestPurchase({
      request: { apple: { sku: PLAN_PRODUCT_IDS[planId] || '' } },
      type: 'subs'
    })
  }
}
